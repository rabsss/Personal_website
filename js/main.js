/* ==========================================================================
   Main Entry Point
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  if (window.PortfolioNav) window.PortfolioNav.init();
  if (window.PortfolioFilters) window.PortfolioFilters.init();
  if (window.PortfolioContent) window.PortfolioContent.init();
});
