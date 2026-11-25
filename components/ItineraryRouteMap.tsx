import { Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CircleMarker, Map as LeafletMap, Polyline } from "leaflet";
import type { ItineraryRouteStop } from "@/content/itinerary-route-stops";
import s from "./ItineraryPages.module.css";

function MapCanvas({ stops, selectedIndex, onSelect, expanded = false }: { stops: ItineraryRouteStop[]; selectedIndex: number; onSelect: (index: number) => void; expanded?: boolean }) {
  const canvas = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef<CircleMarker[]>([]);
  const route = useRef<Polyline | null>(null);
  const onSelectRef = useRef(onSelect);
  const selectedRef = useRef(selectedIndex);

  useEffect(() => { onSelectRef.current = onSelect; selectedRef.current = selectedIndex; }, [onSelect, selectedIndex]);
  useEffect(() => {
    if (!canvas.current || !stops.length) return;
    let disposed = false;
    import("leaflet").then(leaflet => {
      if (disposed || !canvas.current) return;
      const points = stops.map(stop => [stop.coordinates.lat, stop.coordinates.lng] as [number, number]);
      const instance = leaflet.map(canvas.current, { attributionControl: true, dragging: true, scrollWheelZoom: expanded, touchZoom: true, zoomControl: true });
      map.current = instance;
      leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: "&copy; OpenStreetMap contributors" }).addTo(instance);
      if (points.length > 1) {
        route.current = leaflet.polyline(points, { color: "#b65a2b", dashArray: "7 8", lineCap: "round", opacity: .95, weight: 4 }).addTo(instance);
        instance.fitBounds(leaflet.latLngBounds(points).pad(expanded ? .14 : .22), { maxZoom: expanded ? 13 : 10 });
      } else instance.setView(points[0], 11);
      markers.current = stops.map((stop, index) => {
        const marker = leaflet.circleMarker(points[index], { color: "#fff", fillColor: index === selectedRef.current ? "#b65a2b" : "#2a2119", fillOpacity: 1, radius: index === selectedRef.current ? 12 : 9, weight: 3 }).addTo(instance);
        const popup = document.createElement("div");
        const title = document.createElement("strong"); title.textContent = `${String(index + 1).padStart(2, "0")}. ${stop.name}`;
        const copy = document.createElement("p"); copy.textContent = stop.description;
        const button = document.createElement("button"); button.type = "button"; button.textContent = "Explore this day →"; button.addEventListener("click", () => onSelectRef.current(index));
        popup.append(title, copy, button);
        marker.bindPopup(popup, { autoPan: expanded, closeButton: false, maxWidth: expanded ? 360 : 250, minWidth: expanded ? 280 : 210, offset: [0, -4] });
        marker.on("click", () => onSelectRef.current(index));
        return marker;
      });
      markers.current[Math.min(selectedRef.current, markers.current.length - 1)]?.openPopup();
      window.requestAnimationFrame(() => instance.invalidateSize());
    });
    return () => { disposed = true; map.current?.remove(); map.current = null; markers.current = []; route.current = null; };
  }, [expanded, stops]);
  useEffect(() => {
    const instance = map.current;
    if (!instance || !markers.current.length) return;
    markers.current.forEach((marker, index) => { marker.setStyle({ fillColor: index === selectedIndex ? "#b65a2b" : "#2a2119" }); marker.setRadius(index === selectedIndex ? 12 : 9); });
    const stop = stops[selectedIndex];
    if (!stop) return;
    instance.setView([stop.coordinates.lat, stop.coordinates.lng], Math.max(pointsZoom(stops), instance.getZoom()), { animate: false });
    markers.current[selectedIndex]?.openPopup();
  }, [selectedIndex, stops]);
  return <div ref={canvas} className={s.mapLeafletCanvas} role="region" aria-label="Interactive GAPI trip route map" />;
}

function pointsZoom(stops: ItineraryRouteStop[]) { return stops.length === 1 ? 11 : 6; }

export default function ItineraryRouteMap({ stops, selectedIndex, onSelect }: { stops: ItineraryRouteStop[]; selectedIndex: number; onSelect: (index: number) => void }) {
  const [expanded, setExpanded] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const active = stops[selectedIndex];
  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    const opener = openButton.current;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeButton.current?.focus(), 0);
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); setExpanded(false); return; }
      if (event.key !== "Tab" || !dialog.current) return;
      const focusable = Array.from(dialog.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])"));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable.at(-1)!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    window.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", keydown); opener?.focus(); };
  }, [expanded]);

  const expandedMap = expanded && typeof document !== "undefined" ? createPortal(
    <div className={s.mapModal} role="presentation" onMouseDown={() => setExpanded(false)}>
      <div ref={dialog} className={s.mapDialog} id="expanded-route-map" role="dialog" aria-modal="true" aria-labelledby="route-map-title" onMouseDown={event => event.stopPropagation()}>
        <header><div><p>Interactive route</p><h2 id="route-map-title">Explore this journey</h2></div><button ref={closeButton} type="button" onClick={() => setExpanded(false)} aria-label="Close interactive map"><X aria-hidden="true" /></button></header>
        <div className={s.mapDialogBody}><div className={s.mapDialogCanvas}><MapCanvas stops={stops} selectedIndex={selectedIndex} onSelect={onSelect} expanded /></div><aside><p className={s.eyebrow}>Choose a destination</p><ol>{stops.map((stop, index) => <li key={`${stop.name}-${index}`}><button type="button" aria-pressed={selectedIndex === index} onClick={() => onSelect(index)}><span>{String(index + 1).padStart(2, "0")}</span><span><strong>{stop.name}</strong><small>{stop.label}</small></span></button></li>)}</ol>{active && <div className={s.mapDialogDetail} aria-live="polite"><small>Selected destination</small><h3>{active.name}</h3><p>{active.description}</p></div>}</aside></div>
      </div>
    </div>,
    document.body,
  ) : null;

  return <>
    <div className={s.mapCanvas}>
      <MapCanvas stops={stops} selectedIndex={selectedIndex} onSelect={onSelect} />
      <button ref={openButton} className={s.mapExpand} type="button" aria-haspopup="dialog" aria-controls="expanded-route-map" onClick={() => setExpanded(true)}><Maximize2 aria-hidden="true" /><span>Open map</span></button>
    </div>
    {expandedMap}
  </>;
}
