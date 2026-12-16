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
        '<div class="lightbox-dialog" tabindex="-1">' +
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

    function openModal(trigger, viaKeyboard) {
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
        a.className = "lightbox-action";
        a.href = fileUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = fileLabel + " \u2197";
        const note = document.createElement("span");
        note.className = "visually-hidden";
        note.textContent = " (opens in a new tab)";
        a.appendChild(note);
        actionsEl.appendChild(a);
      }
      if (pageUrl) {
        const p = document.createElement("a");
        p.className = "lightbox-action";
        p.href = pageUrl;
        p.textContent = pageLabel + " \u2192";
        actionsEl.appendChild(p);
      }

      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      // Keyboard users land on Close; mouse users get focus on the dialog itself (no ring)
      if (viaKeyboard) {
        closeBtn.focus();
      } else {
        overlay.querySelector(".lightbox-dialog").focus();
      }
    }

    triggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openModal(el, e.detail === 0);
      });
      el.addEventListener("keydown", function (e) {
        if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) {
          e.preventDefault();
          openModal(el, true);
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
