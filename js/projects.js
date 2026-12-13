/* ==========================================================================
   Filterable Project, Engagement & Searchable Certificate Cards
   ========================================================================== */

(function () {
  "use strict";

  function initFilters() {
    const filterGroups = document.querySelectorAll("[data-filter-group]");

    filterGroups.forEach(function (group) {
      const targetName = group.getAttribute("data-filter-group");
      const buttons = Array.from(group.querySelectorAll("[data-filter]"));
      const items = Array.from(document.querySelectorAll("[data-filter-target='" + targetName + "']"));
      const searchInput = document.querySelector("[data-filter-search='" + targetName + "']");
      const hasAllButton = buttons.some(function (b) {
        return b.getAttribute("data-filter") === "all";
      });

      if (!buttons.length || !items.length) return;

      let activeFilter = hasAllButton ? "all" : null;
      const initialBtn = buttons.find(function (b) {
        return b.classList.contains("is-active");
      });
      if (initialBtn) {
        activeFilter = initialBtn.getAttribute("data-filter");
      }

      function applyFilters() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

        items.forEach(function (item) {
          const categories = (item.getAttribute("data-category") || "").split(",").map(function (c) {
            return c.trim();
          });
          const categoryMatch = !activeFilter || activeFilter === "all" || categories.includes(activeFilter);
          const textMatch = !query || item.textContent.toLowerCase().includes(query);
          item.classList.toggle("is-hidden", !(categoryMatch && textMatch));
        });
      }

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const selected = btn.getAttribute("data-filter");

          if (!hasAllButton && activeFilter === selected) {
            activeFilter = null;
            btn.classList.remove("is-active");
            btn.setAttribute("aria-pressed", "false");
          } else {
            activeFilter = selected;
            buttons.forEach(function (b) {
              const isMatch = b === btn;
              b.classList.toggle("is-active", isMatch);
              b.setAttribute("aria-pressed", String(isMatch));
            });
          }

          applyFilters();
        });
      });

      if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
      }

      applyFilters();
    });
  }

  window.PortfolioFilters = { init: initFilters };
})();
