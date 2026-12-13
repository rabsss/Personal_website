/* ==========================================================================
   Accessible Automatic + Manual Photo Slider (Pause on Hover, Lightbox Ready)
   ========================================================================== */

(function () {
  "use strict";

  function initSliders() {
    const sliders = document.querySelectorAll("[data-slider]");
    if (!sliders.length) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    sliders.forEach(function (slider) {
      const track = slider.querySelector("[data-slider-track]");
      const slides = Array.from(slider.querySelectorAll("[data-slider-slide]"));
      const prevBtn = slider.querySelector("[data-slider-prev]");
      const nextBtn = slider.querySelector("[data-slider-next]");
      const dots = Array.from(slider.querySelectorAll("[data-slider-dot]"));
      const counter = slider.querySelector("[data-slider-counter]");

      if (!track || slides.length <= 1) return;

      let current = 0;
      let timer = null;
      const intervalMs = parseInt(slider.getAttribute("data-slider-interval") || "4000", 10);

      function goTo(index) {
        current = (index + slides.length) % slides.length;
        track.style.transform = "translateX(-" + current * 100 + "%)";

        slides.forEach(function (slide, idx) {
          slide.setAttribute("aria-hidden", idx === current ? "false" : "true");
        });

        dots.forEach(function (dot, idx) {
          const active = idx === current;
          dot.classList.toggle("is-active", active);
          dot.setAttribute("aria-pressed", String(active));
        });

        if (counter) {
          counter.textContent = current + 1 + " / " + slides.length;
        }
      }

      function stopAuto() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }

      function startAuto() {
        if (prefersReducedMotion) return;
        stopAuto();
        timer = setInterval(function () {
          goTo(current + 1);
        }, intervalMs);
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          goTo(current - 1);
          startAuto();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          goTo(current + 1);
          startAuto();
        });
      }

      dots.forEach(function (dot, idx) {
        dot.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          goTo(idx);
          startAuto();
        });
      });

      slider.addEventListener("mouseenter", stopAuto);
      slider.addEventListener("mouseleave", startAuto);
      slider.addEventListener("focusin", stopAuto);
      slider.addEventListener("focusout", startAuto);

      goTo(0);
      startAuto();
    });
  }

  window.PortfolioSliders = { init: initSliders };
})();
