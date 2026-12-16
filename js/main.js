/* ==========================================================================
   Main Entry Point, Safe CV Download, Copy Email & Contact Form Composer
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  if (window.PortfolioNav) window.PortfolioNav.init();
  if (window.PortfolioFilters) window.PortfolioFilters.init();
  if (window.PortfolioContent) window.PortfolioContent.init();
  if (window.PortfolioSliders) window.PortfolioSliders.init();
  if (window.PortfolioLightbox) window.PortfolioLightbox.init();
  if (window.PortfolioMap) window.PortfolioMap.init();
  if (window.PortfolioInteractions) window.PortfolioInteractions.init();

  document.querySelectorAll("[data-cv-download]").forEach(function (btn) {
    btn.addEventListener("click", async function (e) {
      e.preventDefault();
      const target = btn.getAttribute("data-cv-download");
      const statusEl = document.querySelector("[data-cv-status]");
      if (!target) return;

      if (window.location.protocol === "file:") {
        const dl = document.createElement("a");
        dl.href = target;
        dl.setAttribute("download", "Poudyal_Rabina_CV.pdf");
        document.body.appendChild(dl);
        dl.click();
        dl.remove();
        return;
      }

      try {
        const res = await fetch(target, { method: "HEAD" });
        if (!res.ok) throw new Error("CV not uploaded");
        const dl = document.createElement("a");
        dl.href = target;
        dl.setAttribute("download", "Poudyal_Rabina_CV.pdf");
        document.body.appendChild(dl);
        dl.click();
        dl.remove();
      } catch (_) {
        if (statusEl) {
          statusEl.textContent = "CV file not yet available at " + target;
          statusEl.hidden = false;
        }
      }
    });
  });

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", async function () {
      const email = btn.getAttribute("data-copy-email");
      const feedback = document.querySelector("[data-copy-feedback]");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        if (feedback) {
          feedback.textContent = "Email address copied to clipboard: " + email;
          feedback.hidden = false;
        }
      } catch (_) {
        if (feedback) {
          feedback.textContent = "Email: " + email;
          feedback.hidden = false;
        }
      }
    });
  });

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const status = document.querySelector("[data-form-status]");
      const name = (contactForm.querySelector("[name='name']")?.value || "").trim();
      const email = (contactForm.querySelector("[name='email']")?.value || "").trim();
      const subject = (contactForm.querySelector("[name='subject']")?.value || "").trim();
      const message = (contactForm.querySelector("[name='message']")?.value || "").trim();

      if (!name || !email || !subject || !message) {
        if (status) {
          status.textContent = "Please complete Name, Email, Subject, and Message before sending.";
          status.hidden = false;
        }
        return;
      }

      const body = "From: " + name + " (" + email + ")\n\n" + message;
      const mailto =
        "mailto:poudyalrabina@gmail.com?subject=" +
        encodeURIComponent("[ePortfolio] " + subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = mailto;
      if (status) {
        status.textContent = "Opening your email client addressed to poudyalrabina@gmail.com...";
        status.hidden = false;
      }
    });
  }
});
