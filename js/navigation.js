/* ==========================================================================
   Header Navigation: Accessible Menu Toggle & Active Section Highlight
   ========================================================================== */

(function () {
  "use strict";

  function initMenu(header) {
    const nav = header.querySelector("[data-site-nav]");
    const toggle = header.querySelector("[data-nav-toggle]");
    if (!nav || !toggle) return;

    const toggleLabel = toggle.querySelector(".visually-hidden");

    function isOpen() {
      return nav.classList.contains("is-open");
    }

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (toggleLabel) toggleLabel.textContent = open ? "Close menu" : "Menu";
    }

    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (isOpen() && window.getComputedStyle(toggle).display === "none") setOpen(false);
    });
  }

  // Highlight the link of the section currently in view (single page only)
  function initScrollSpy(header) {
    const links = Array.from(header.querySelectorAll('.nav-link[href^="#"]'));
    const pairs = links
      .map(function (link) {
        return { link: link, section: document.getElementById(link.getAttribute("href").slice(1)) };
      })
      .filter(function (pair) {
        return pair.section;
      });
    if (!pairs.length) return;

    let current = null;
    let ticking = false;

    function setActive(pair) {
      if (pair === current) return;
      current = pair;
      pairs.forEach(function (p) {
        const active = p === pair;
        p.link.classList.toggle("is-active", active);
        if (active) {
          p.link.setAttribute("aria-current", "true");
        } else {
          p.link.removeAttribute("aria-current");
        }
      });
    }

    function update() {
      ticking = false;
      const offset = header.offsetHeight + 96;
      let active = pairs[0];
      pairs.forEach(function (pair) {
        if (pair.section.getBoundingClientRect().top <= offset) active = pair;
      });
      // At the very bottom the last (short) section counts as current
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        active = pairs[pairs.length - 1];
      }
      setActive(active);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  }

  function initNavigation() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    initMenu(header);
    initScrollSpy(header);
  }

  window.PortfolioNav = { init: initNavigation };
})();
