/* ==========================================================================
   Filterable Project & Engagement Cards
   ========================================================================== */

(function () {
  "use strict";

  function initFilters() {
    const filterGroups = document.querySelectorAll("[data-filter-group]");

    filterGroups.forEach(function (group) {
      const targetName = group.getAttribute("data-filter-group");
      const buttons = group.querySelectorAll("[data-filter]");
      const items = document.querySelectorAll("[data-filter-target='" + targetName + "']");

      if (!buttons.length || !items.length) return;

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const selected = btn.getAttribute("data-filter");

          buttons.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          items.forEach(function (item) {
            if (selected === "all") {
              item.classList.remove("is-hidden");
              return;
            }
            const categories = (item.getAttribute("data-category") || "").split(",");
            item.classList.toggle("is-hidden", !categories.includes(selected));
          });
        });
      });
    });
  }

  window.PortfolioFilters = { init: initFilters };
})();
