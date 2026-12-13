/* ==========================================================================
   Accessible Image & Certificate Lightbox (Certificates & Conferences Gallery)
   ========================================================================== */

(function () {
  "use strict";

  function initLightbox() {
    const triggers = document.querySelectorAll("[data-lightbox-title]");
    if (!triggers.length) return;

    let overlay = document.getElementById("portfolio-lightbox");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "portfolio-lightbox";
      overlay.className = "lightbox-overlay";
      overlay.hidden = true;
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "lightbox-title-el");
      overlay.innerHTML =
        '<div class="lightbox-dialog">' +
          '<div class="lightbox-header">' +
            '<div>' +
              '<div class="card-meta" id="lightbox-meta-el"></div>' +
              '<h2 class="card-title" id="lightbox-title-el" style="margin-bottom:0;"></h2>' +
            '</div>' +
            '<button class="lightbox-close" type="button" data-lightbox-close>Close &times;</button>' +
          '</div>' +
          '<div class="lightbox-media" id="lightbox-media-wrap" hidden>' +
            '<img id="lightbox-img-el" src="" alt="">' +
          '</div>' +
          '<div class="lightbox-body">' +
            '<p class="card-body" id="lightbox-desc-el"></p>' +
            '<div class="btn-row" id="lightbox-actions-el" style="margin-top:0.5rem;"></div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
    }

    const titleEl = document.getElementById("lightbox-title-el");
    const metaEl = document.getElementById("lightbox-meta-el");
    const mediaWrap = document.getElementById("lightbox-media-wrap");
    const imgEl = document.getElementById("lightbox-img-el");
    const descEl = document.getElementById("lightbox-desc-el");
    const actionsEl = document.getElementById("lightbox-actions-el");
    const closeBtn = overlay.querySelector("[data-lightbox-close]");
    let lastFocused = null;

    function closeModal() {
      overlay.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function openModal(trigger) {
      lastFocused = document.activeElement;
      const title = trigger.getAttribute("data-lightbox-title") || "";
      const meta = trigger.getAttribute("data-lightbox-meta") || "";
      const desc = trigger.getAttribute("data-lightbox-desc") || "";
      const imgSrc = trigger.getAttribute("data-lightbox-img") || "";
      const imgAlt = trigger.getAttribute("data-lightbox-alt") || title;
      const fileUrl = trigger.getAttribute("data-lightbox-file") || "";
      const fileLabel = trigger.getAttribute("data-lightbox-file-label") || "Open Original File";
      const pageUrl = trigger.getAttribute("data-lightbox-page") || "";
      const pageLabel = trigger.getAttribute("data-lightbox-page-label") || "Related Page";

      titleEl.textContent = title;
      metaEl.textContent = meta;
      descEl.textContent = desc;

      if (imgSrc) {
        imgEl.src = imgSrc;
        imgEl.alt = imgAlt;
        mediaWrap.hidden = false;
      } else {
        imgEl.src = "";
        imgEl.alt = "";
        mediaWrap.hidden = true;
      }

      actionsEl.innerHTML = "";
      if (fileUrl) {
        const a = document.createElement("a");
        a.className = "btn btn-primary btn-sm";
        a.href = fileUrl;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = fileLabel;
        actionsEl.appendChild(a);
      }
      if (pageUrl) {
        const p = document.createElement("a");
        p.className = "btn btn-outline btn-sm";
        p.href = pageUrl;
        p.textContent = pageLabel;
        actionsEl.appendChild(p);
      }

      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    triggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openModal(el);
      });
      el.addEventListener("keydown", function (e) {
        if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) {
          e.preventDefault();
          openModal(el);
        }
      });
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) {
        closeModal();
      }
    });
  }

  window.PortfolioLightbox = { init: initLightbox };
})();
