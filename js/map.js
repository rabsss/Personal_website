/* ==========================================================================
   Interactive Academic Mobility & Experience Map (Leaflet + Clean Fallback)
   City & Institution Level Only (No Private Addresses)
   ========================================================================== */

(function () {
  "use strict";

  const LOCATIONS = [
    {
      id: "salzburg",
      label: "Salzburg, Austria (Current)",
      title: "Paris-Lodron University of Salzburg (PLUS)",
      country: "Austria",
      coords: [47.8095, 13.055],
      kind: "current",
      period: "Sept 2026 – Current",
      summary: "First-year academic base for the Erasmus Mundus Copernicus Master in Digital Earth (GeoData Science track).",
      url: "https://www.plus.ac.at/"
    },
    {
      id: "vannes",
      label: "Vannes, France (Year 2)",
      title: "Université Bretagne Sud (UBS)",
      country: "France",
      coords: [47.6582, -2.7608],
      kind: "stop",
      period: "Year 2 Mobility",
      summary: "Second-year GeoData Science (GeoDSc) specialisation destination in Vannes, Brittany.",
      url: "https://www.univ-ubs.fr/"
    },
    {
      id: "kathmandu",
      label: "Kathmandu & Dhulikhel, Nepal",
      title: "Kathmandu University & GIS Engineering Roles",
      country: "Nepal",
      coords: [27.7172, 85.324],
      kind: "stop",
      period: "2019 – Sept 2026",
      summary: "B.E. Geomatics Engineering (KU, Dhulikhel), KLL Internship, Genesis Consultancy, KMC GIS Engineer, and FIG Regional Conference 2024.",
      url: "https://ku.edu.np/"
    },
    {
      id: "bohol",
      label: "Bohol, Philippines",
      title: "2025 Advanced Institute on Natural Hazards",
      country: "Philippines",
      coords: [9.85, 124.1435],
      kind: "event",
      period: "July 2025",
      summary: "Funded participant focusing on GIS and Remote Sensing for natural hazard assessment and mitigation.",
      url: "engagements/index.html"
    },
    {
      id: "coxsbazar",
      label: "Cox's Bazar, Bangladesh",
      title: "State of the Map Asia 2024",
      country: "Bangladesh",
      coords: [21.4272, 92.0058],
      kind: "event",
      period: "December 2024",
      summary: "Grant-funded presenter: \"OSM: Women Mapping POIs - Emergency Care Mapping\".",
      url: "engagements/index.html"
    },
    {
      id: "nairobi",
      label: "Nairobi, Kenya",
      title: "State of the Map 2024",
      country: "Kenya",
      coords: [-1.2921, 36.8219],
      kind: "event",
      period: "September 2024",
      summary: "Grant awardee & presenter: \"Usability of OSM in Nepal\" (OSM Spectrum).",
      url: "engagements/index.html"
    },
    {
      id: "wuhan",
      label: "Wuhan, China",
      title: "International GeoInformatics Summer School (IGSS)",
      country: "China",
      coords: [30.5928, 114.3055],
      kind: "event",
      period: "June 2024",
      summary: "Scholarship-awarded participant & presenter on Kathmandu LULC, NDVI, and NDBI change.",
      url: "engagements/index.html"
    }
  ];

  function resolveHref(rawHref) {
    if (!rawHref || rawHref.startsWith("http")) return rawHref;
    const isSubdir = /\/(cde-journey|previous-work|research|engagements|awards|skills|certificates)\//.test(window.location.pathname);
    return isSubdir ? "../" + rawHref : rawHref;
  }

  function initMobilityMap() {
    const root = document.querySelector("[data-mobility-map]");
    if (!root) return;

    const chipBar = root.querySelector("[data-map-chips]");
    const canvas = root.querySelector("[data-map-canvas]");
    const detailTitle = root.querySelector("[data-map-title]");
    const detailPeriod = root.querySelector("[data-map-period]");
    const detailSummary = root.querySelector("[data-map-summary]");
    const detailLink = root.querySelector("[data-map-link]");

    function renderDetail(loc) {
      if (detailTitle) detailTitle.textContent = loc.title + " (" + loc.country + ")";
      if (detailPeriod) detailPeriod.textContent = loc.period;
      if (detailSummary) detailSummary.textContent = loc.summary;
      if (detailLink) {
        detailLink.href = resolveHref(loc.url);
        detailLink.textContent = loc.url.startsWith("http") ? "Institution Website \u2197" : "View Engagements \u2192";
        if (loc.url.startsWith("http")) {
          detailLink.target = "_blank";
          detailLink.rel = "noopener";
        } else {
          detailLink.removeAttribute("target");
          detailLink.removeAttribute("rel");
        }
      }
      if (chipBar) {
        chipBar.querySelectorAll("[data-loc-id]").forEach(function (btn) {
          btn.classList.toggle("is-active", btn.getAttribute("data-loc-id") === loc.id);
        });
      }
    }

    const markerMap = {};
    let mapInstance = null;

    if (chipBar) {
      LOCATIONS.forEach(function (loc) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "map-chip" + (loc.kind === "current" ? " map-chip--current is-active" : "");
        btn.setAttribute("data-loc-id", loc.id);
        btn.textContent = loc.label;
        btn.addEventListener("click", function () {
          renderDetail(loc);
          if (mapInstance && markerMap[loc.id]) {
            const zoomLevel = loc.id === "salzburg" || loc.id === "vannes" ? 5 : 4;
            mapInstance.flyTo(loc.coords, zoomLevel, { duration: 0.7 });
            markerMap[loc.id].openPopup();
          }
        });
        chipBar.appendChild(btn);
      });
    }

    renderDetail(LOCATIONS[0]);

    if (canvas && typeof window.L !== "undefined") {
      mapInstance = window.L.map(canvas, { scrollWheelZoom: false }).setView([36, 38], 2);

      window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        maxZoom: 18
      }).addTo(mapInstance);

      // Academic mobility arc: Kathmandu -> Salzburg -> Vannes
      const academicPath = [
        [27.7172, 85.324],
        [47.8095, 13.055],
        [47.6582, -2.7608]
      ];
      window.L.polyline(academicPath, {
        color: "#1689B8",
        weight: 2.5,
        dashArray: "6 6",
        opacity: 0.8
      }).addTo(mapInstance);

      LOCATIONS.forEach(function (loc) {
        const cls =
          loc.kind === "current"
            ? "map-marker-current"
            : loc.kind === "stop"
              ? "map-marker-stop"
              : "map-marker-event";

        const icon = window.L.divIcon({
          className: "",
          html: '<div class="' + cls + '" title="' + loc.title + '"></div>',
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });

        const marker = window.L.marker(loc.coords, { icon: icon }).addTo(mapInstance);
        marker.bindPopup(
          "<strong>" + loc.title + "</strong><br>" +
          "<span>" + loc.country + " &bull; " + loc.period + "</span><br>" +
          '<span style="font-size:12px;">' + loc.summary + "</span>"
        );
        marker.on("click", function () {
          renderDetail(loc);
        });
        markerMap[loc.id] = marker;
      });
    } else if (canvas) {
      canvas.innerHTML =
        '<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:1.5rem;text-align:center;color:#102D50;">' +
        '<div><strong>Interactive Academic Mobility Stops Loaded Below</strong><p style="font-size:0.86rem;color:#667085;margin-top:0.35rem;">Select any location button above to inspect Salzburg (Current), Vannes (Year 2), Kathmandu, and international conference venues.</p></div>' +
        "</div>";
    }
  }

  window.PortfolioMap = { init: initMobilityMap };
})();
