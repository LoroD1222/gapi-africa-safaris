(() => {
  const { pixelId, cookie } = document.currentScript.dataset;
  const panel = document.getElementById("measurement-choice");
  const settings = document.querySelector("[data-measurement-settings]");
  if (!pixelId || !panel || !settings) return;
  const settingsButton = settings.querySelector("button");
  let lastPage;

  function choice() {
    return document.cookie.split("; ").find(item => item.startsWith(cookie + "="))?.split("=")[1];
  }

  function startPixel() {
    if (window.fbq) return;
    function pixel(...args) {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    }
    pixel.queue = [];
    pixel.loaded = true;
    pixel.version = "2.0";
    pixel.push = pixel;
    window.fbq = window._fbq = pixel;
    pixel("set", "autoConfig", false, pixelId);
    pixel("init", pixelId);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  function pageView() {
    if (choice() !== "allow") return;
    const page = location.pathname + location.search;
    if (page === lastPage) return;
    startPixel();
    window.fbq("consent", "grant");
    window.fbq("track", "PageView");
    lastPage = page;
  }

  function refreshChoice() {
    const saved = choice();
    if (saved === "allow") pageView();
    else {
      window.fbq?.("consent", "revoke");
      lastPage = undefined;
    }
    panel.hidden = saved === "allow" || saved === "decline";
  }

  settings.hidden = false;
  settingsButton.addEventListener("click", () => {
    panel.hidden = false;
    panel.querySelector("button").focus();
  });
  panel.addEventListener("click", event => {
    const value = event.target.closest("button")?.dataset.choice;
    if (value !== "allow" && value !== "decline") return;
    document.cookie = cookie + "=" + value + "; Path=/; Max-Age=15552000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
    refreshChoice();
  });
  window.addEventListener("gapi:page-view", pageView);
  window.addEventListener("pageshow", refreshChoice);
  window.addEventListener("focus", refreshChoice);
  window.addEventListener("gapi:enquiry-sent", event => {
    if (choice() === "allow" && typeof event.detail === "string" && event.detail) {
      window.fbq?.("track", "Lead", {}, { eventID: event.detail });
    }
  });
  refreshChoice();
})();
