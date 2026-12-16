/* ==========================================================================
   Accessible Tabs (Skills) & Section Reveal Animations
   Tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End move
   between tabs; Tab moves into the active panel.
   ========================================================================== */

(function () {
  "use strict";

  const reduceMotion =
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function playEntrance(panel) {
    if (!panel || reduceMotion) return;
    panel.classList.remove("is-animating");
    void panel.offsetWidth; // restart the CSS animation
    panel.classList.add("is-animating");
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (root) {
      const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
      const panels = tabs.map(function (tab) {
        return document.getElementById(tab.getAttribute("aria-controls"));
      });

      function select(tab, moveFocus) {
        tabs.forEach(function (t, i) {
          const selected = t === tab;
          t.setAttribute("aria-selected", String(selected));
          t.tabIndex = selected ? 0 : -1;
          t.classList.toggle("is-active", selected);
          if (panels[i]) {
            panels[i].hidden = !selected;
            panels[i].classList.toggle("is-active", selected);
          }
        });
        if (moveFocus) tab.focus();
        playEntrance(panels[tabs.indexOf(tab)]);
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          if (tab.getAttribute("aria-selected") !== "true") select(tab, false);
        });

        tab.addEventListener("keydown", function (event) {
          let target = null;
          switch (event.key) {
            case "ArrowRight":
            case "ArrowDown":
              target = tabs[(index + 1) % tabs.length];
              break;
            case "ArrowLeft":
            case "ArrowUp":
              target = tabs[(index - 1 + tabs.length) % tabs.length];
              break;
            case "Home":
              target = tabs[0];
              break;
            case "End":
              target = tabs[tabs.length - 1];
              break;
            default:
              return;
          }
          event.preventDefault();
          select(target, true);
        });
      });
    });
  }

  function initReveal() {
    const sections = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!sections.length) return;

    function reveal(section) {
      section.classList.add("is-revealed");
      playEntrance(section.querySelector(".skills-panel.is-active"));
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach(function (section) {
        section.classList.add("is-revealed");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  window.PortfolioInteractions = {
    init: function () {
      initTabs();
      initReveal();
    }
  };
})();
