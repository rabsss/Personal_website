/* ==========================================================================
   Accessible Sidebar & Mobile Drawer Navigation
   ========================================================================== */

(function () {
  "use strict";

  function initNavigation() {
    const sidebar = document.querySelector("[data-sidebar]");
    const toggleBtn = document.querySelector("[data-menu-toggle]");
    const backdrop = document.querySelector("[data-sidebar-backdrop]");

    if (!sidebar || !toggleBtn) return;

    function setOpen(isOpen) {
      sidebar.classList.toggle("is-open", isOpen);
      if (backdrop) backdrop.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "Close" : "Menu";
    }

    toggleBtn.addEventListener("click", function () {
      const nextState = !sidebar.classList.contains("is-open");
      setOpen(nextState);
    });

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setOpen(false);
      });
    }

    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 960) {
          setOpen(false);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  window.PortfolioNav = { init: initNavigation };
})();
