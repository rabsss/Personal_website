# Rabina Poudyal — CDE Academic & Professional ePortfolio

Static, responsive academic ePortfolio for **Rabina Poudyal** (Geomatics Engineer & Erasmus Mundus Scholar, Copernicus Master in Digital Earth — GeoData Science track).

## Workspace & Asset Inventory

- **Hosting Setup:** GitHub Pages (`origin`: `https://github.com/rabsss/Personal_website.git`, `CNAME`: `rabinapoudyal.com.np`).
- **Present in Repo:**
  - `assets/images/profile-portrait.jpg` (copied safely from `assets/img/profile1.jpg`)
  - `assets/documents/Poudyal_Rabina_CV.pdf` (copied from `Assests/Poudyal_Rabina_CV.pdf` for direct Download CV)
  - `assets/images/graduation-ku.jpg` (upright web-optimised Kathmandu University graduation photo)
  - `assets/images/fig-rc-2024.jpg` (FIG Regional Conference 2024 photo)
  - `assets/images/coral-reefs-map.jpg` and `assets/images/kathmandu-lulc-map.jpg` (research map thumbnails)
  - `assets/logos/cde-logo.jpg` (Copernicus Master in Digital Earth logo), `assets/logos/eu-cofunded.jpg`, `assets/logos/plus-salzburg.png`, `assets/logos/ubs-france.png`
  - `assets/certificates/` (all 11 verified certificates from `prot/` plus rendered PNG previews for PDFs)
  - `project/final_project.pdf` (Coral Reefs research poster PDF)
  - `project/lulc.pdf` (Kathmandu District LULC *Journal on Geoinformatics* PDF)
  - `assets/img/20240830_160039.jpg` (raw graduation archive; upright web copy placed in `assets/images/graduation-ku.jpg`)
  - `project/uav.pdf` (kept untouched; Rabina Poudyal is not listed as an author on that PDF, so it is not attributed)
- **Confirmation / Media Queue (For Owner Review):**
  - Direct article URL/DOI for *RMUTL Engineering Journal* Mekong River NDTI paper (Dec 2025)
  - Event photographs for SOTM Asia 2024, SOTM 2024 Nairobi, IGSS 2024 Wuhan, CLIGEOS-2024, and AINHA 2025 Bohol (if available)
  - Semester 1 course names, slides/reports, and personal reflections (`cde-journey/semester-1.html`)
  - Project screenshots/maps for GeoClimate, Flood & Landslide U-Net, RUSLE, and MCDA case studies
  - Confirm if `poudyalrabina@gmail.com` vs `rabinapoudyal815@gmail.com` should both be listed or one kept canonical (currently using `poudyalrabina@gmail.com` per CV)

## Folder Structure

```text
/
├── index.html                  # Home: Intro, Salzburg Location, Dual Education, Mobility Map, Download CV, Skills
├── contact.html                # Email (mailto: & copy), LinkedIn, GitHub, Google Scholar, Message Form
├── cde-journey/
│   ├── index.html              # Two-Year Mobility Timeline, CDE GeoData Science, Semester Stages, Bottom Logos, Placements
│   ├── semester-1.html         # Semester 1 Coursework & Reflection Template
│   └── thesis.html             # Future Master's Thesis Placeholder
├── previous-work/
│   ├── index.html              # KMC, Genesis, KLL, KU Foundation & Filterable Projects
│   ├── geoclimate.html         # GeoClimate / VCSP Hackathon 2025 Case Study
│   ├── flood-landslide-unet.html
│   ├── rusle-kavrepalanchowk.html
│   └── dumpsite-mcda-palpa.html
├── research/index.html         # Research Interests & 3-Column Visual Publication Cards (Authors, Maps, Tags, DOI/Scholar)
├── engagements/index.html      # Interactive Conference & Summer School Gallery (Lightbox)
├── certificates/index.html     # 11 Filterable Verified Certificates from PROT Folder (Lightbox + Original PDFs)
├── awards/index.html           # Visual Awards & Recognition Cards
├── skills/index.html           # Grouped Technical & Language Skills (no percentage bars)
├── css/                        # tokens.css, style.css, components.css, responsive.css
├── js/                         # navigation.js, projects.js, content.js, main.js
└── data/                       # projects.json, publications.json, engagements.json, awards.json
```

## Local Preview & Deployment

- **Local Preview:** Open `index.html` directly in any browser, or run a static server (e.g., `npx serve .` or `python -m http.server 8000`) from the project root.
- **Deployment & Domain:**
  - Confirmed final hostname: `rabinapoudyal.com.np` (configured in `CNAME` and canonical links across all 15 HTML pages).
  - Push `cde-eportfolio-v1` to `origin/main` when you are ready to publish live to GitHub Pages.

## Self-Review Checklist (Mapped to `CDE_ePortfolio_regulations.pdf` & `ePortfolio_assessment_criteria_CDE.xlsx`)

### A. CDE Content Regulations (`CDE_ePortfolio_regulations.pdf`)
- [x] **Web-friendly & Clear Structure:** Short, concise copy with informative headings and consistent navigation across all pages.
- [x] **Funding & Partner University Attribution:** Linked EU Erasmus Mundus, PLUS Salzburg, Université Bretagne Sud, and CDE logo slot arranged on `cde-journey/index.html`.
- [x] **Respect Privacy & Anti-Harassment:** Private referee contacts, birthday, and private address excluded; respectful academic tone maintained.
- [ ] **Document & Critically Assess Learning Experience:** Add Semester 1 reflections in `cde-journey/semester-1.html` (*“Reflect in a respectful manner and provide either information or bring in constructive feedback or proposals”*).
- [ ] **Copyrights & Excerpts:** As you add coursework artifacts, post excerpts only, avoid exam-content plagiarism, and cite every external source/figure.

### B. Assessment Rubric — Exemplary Criteria (after Joan Vandervelde, `ePortfolio_assessment_criteria_CDE.xlsx`)
- [ ] **1. Selection of Artifacts:** Confirm a wide variety of relevant Semester 1 & portfolio artifacts (maps, code, slides, reports) are linked directly to learning goals.
- [ ] **2. Descriptive Text:** Every uploaded artifact includes a caption explaining its importance with **title, author, and date**.
- [ ] **3. Reflective Commentary:** Reflections clearly show growth, competencies, accomplishments, **short- and long-term learning goals**, and **constructive critique / practical alternatives**.
- [ ] **4. Citations:** All external images, media, and text include properly formatted citations.
- [x] **5. Navigation:** Intuitive slim sidebar + mobile drawer; all internal pages and external links verified.
- [x] **6. Usability & Accessibility (Text Elements, Layout, Color):** Clear typographic hierarchy, consistent whitespace, readable contrast, and `alt` text on all images.
- [x] **7. Writing Conventions:** British/international English checked across all static pages (re-check whenever you add new text).
- [ ] **8. Multimedia Elements (Optional):** Add project screenshots, concept maps, or conference photos with descriptive `alt` text.
