# Rabina Poudyal — Academic & Professional ePortfolio

Live website: **[https://rabinapoudyal.com.np/](https://rabinapoudyal.com.np/)**

Personal academic and professional ePortfolio for **Rabina Poudyal** — Geomatics Engineer, GIS & Remote Sensing Specialist, and GeoData Science Master's Student in the Erasmus Mundus Joint Master **Copernicus Master in Digital Earth (CDE)**.

---

## Tech Stack

- **Markup & Styling:** Semantic HTML5 and modular CSS3 (`tokens.css`, `style.css`, `components.css`, `responsive.css`)
- **Typography:** Google Fonts (`Bricolage Grotesque` & `Figtree`)
- **Interactivity:** Vanilla JavaScript (section navigation, mobile menu drawer, project category filters, skills category tabs, image sliders, and full-size certificate/photo lightbox)
- **Data:** Structured JSON (`data/`)
- **Build Step:** None — pure static site served directly on GitHub Pages

---

## Portfolio Sections

The main entry point (`index.html`) is a responsive single-page layout with a sticky top navigation bar and anchor links, supported by dedicated detail pages and clean section redirects:

1. **Home & Education (`#home`, `#education`):** Profile overview, quick links, and academic background (Copernicus Master in Digital Earth — GeoData Science track; B.E. in Geomatics Engineering, Kathmandu University).
2. **CDE Journey (`#cde-journey`):** Semester progression across Year 1 (Paris-Lodron University of Salzburg, Austria), Year 2 (Université Bretagne Sud, Vannes, France), and Master's Thesis (`cde-journey/semester-1.html` – `semester-3.html`, `thesis.html`).
3. **Previous Work & Projects (`#previous-work`):** Experience with Kathmandu Metropolitan City, Genesis Consultancy, and Kathmandu Living Labs alongside filterable projects (`All Projects`, `GeoAI`, `Hackathons`, `Geospatial Projects`, `Open Source`) and dedicated case-study pages under `previous-work/`.
4. **Research & Publications (`#research`):** Research interests and peer-reviewed publications with verified DOI links.
5. **Conferences & Engagements (`#engagements`):** Conferences & presentations (including State of the Map), workshops, summer schools, and volunteer community work.
6. **Certificates (`#certificates`):** Verified academic, technical, and workshop credentials with lightbox previews.
7. **Awards & Recognition (`#awards`):** Hackathon achievements (VCSP Hackathon 2025, FMTM Hackathon), scholarships, and honours.
8. **Skills (`#skills`):** Categorized technical skills across GIS, Remote Sensing, Surveying, Programming/Web GIS, and Data/Tools.
9. **Contact (`#contact`):** Direct email and academic/professional links.

---

## Project Structure

```text
/
├── index.html                  # Single-page portfolio (#home through #contact)
├── CNAME                       # Custom domain configuration (rabinapoudyal.com.np)
├── robots.txt                  # Search crawler instructions
├── sitemap.xml                 # Sitemap for search engines
├── contact.html                # Redirects to index.html#contact
├── cde-journey/
│   ├── index.html              # Redirects to index.html#cde-journey
│   ├── semester-1.html         # Semester 1 coursework & reflections
│   ├── semester-2.html         # Semester 2 coursework
│   ├── semester-3.html         # Semester 3 coursework
│   └── thesis.html             # Master's Thesis page
├── previous-work/
│   ├── index.html              # Redirects to index.html#previous-work
│   ├── geoclimate.html         # GeoClimate / VCSP Hackathon 2025
│   ├── fmtm-hackathon.html     # FMTM Hackathon — Task-Splitting Algorithm
│   ├── geotrace.html           # GeoTrace open-source Android GPS logger
│   ├── flood-landslide-unet.html
│   ├── rusle-kavrepalanchowk.html
│   └── dumpsite-mcda-palpa.html
├── awards/, certificates/,     # Section redirect pages (19 total .html files)
│   engagements/, research/, skills/
├── css/
│   ├── tokens.css              # Colour, spacing, and typography tokens
│   ├── style.css               # Base layout and section styles
│   ├── components.css          # Cards, sliders, lightbox, filters, and buttons
│   └── responsive.css          # Tablet and mobile breakpoints
├── js/
│   ├── main.js                 # Entry initialization
│   ├── navigation.js           # Top navigation & mobile hamburger menu
│   ├── interactions.js         # Section reveal & skills category tabs
│   ├── projects.js             # Project category filtering
│   ├── slider.js               # Hackathon/project photo sliders
│   ├── lightbox.js             # Full-size image & certificate modal
│   ├── content.js              # Structured content helpers
│   └── map.js                  # Spatial utilities
├── data/
│   ├── awards.json
│   ├── engagements.json
│   ├── projects.json
│   └── publications.json
├── assets/
│   ├── certificates/           # Certificates and PDF preview images
│   ├── documents/              # Downloadable CV
│   ├── images/                 # Portrait, event photos, maps, and skills/icons/
│   ├── img/                    # Supporting media assets
│   └── logos/                  # Institutional & partner logos
└── project/                    # Supporting research posters and papers
```

---

## Local Preview

Because the portfolio fetches data and redirects relative paths cleanly over HTTP, run a lightweight local static server from the project root rather than opening HTML files directly via `file://`:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open [http://localhost:8000/](http://localhost:8000/) in your browser.

---

## Deployment & Custom Domain

- **Hosting:** Deployed automatically via **GitHub Pages** from the `main` branch (`https://github.com/rabsss/Personal_website`).
- **Custom Domain & HTTPS:** Configured via `CNAME` (`rabinapoudyal.com.np`) with **Cloudflare** DNS/HTTPS proxy in front of GitHub Pages.
- **Asset Paths:** All stylesheets, scripts, JSON files, and media use relative paths with exact-case filenames for Linux/GitHub Pages compatibility.
- **Browser Cache Note:** After pushing updates to `main`, wait 1–2 minutes for the GitHub Pages build (`pages build and deployment`) to finish, then perform a hard refresh (`Ctrl + F5` on Windows / `Cmd + Shift + R` on macOS) if a previously visited browser tab shows cached styles.
