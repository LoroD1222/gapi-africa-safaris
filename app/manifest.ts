import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GAPI Africa Safaris",
    short_name: "GAPI Safaris",
    description: "Private Serengeti safaris, Zanzibar escapes, and Tanzania adventures planned by local experts.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ef",
    theme_color: "#231b14",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
