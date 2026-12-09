/* ==========================================================================
   Optional JSON Data Loader (HTTP / GitHub Pages)
   Pages ship pre-rendered for offline/file:// reliability while supporting
   data/projects.json & data/publications.json extensions when hosted.
   ========================================================================== */

(function () {
  "use strict";

  async function inspectDataInventory() {
    if (window.location.protocol === "file:") return;
    const container = document.querySelector("[data-json-source]");
    if (!container) return;

    const src = container.getAttribute("data-json-source");
    if (!src) return;

    try {
      const response = await fetch(src, { cache: "no-store" });
      if (!response.ok) return;
      const items = await response.json();
      container.setAttribute("data-json-count", String(items.length));
    } catch (_) {
      // Fail quietly; static HTML remains complete
    }
  }

  window.PortfolioContent = { init: inspectDataInventory };
})();
