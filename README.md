# Rabina Poudyal — CDE Academic & Professional ePortfolio

Static, responsive academic ePortfolio for **Rabina Poudyal** (Geomatics Engineer & Erasmus Mundus Scholar, Copernicus Master in Digital Earth — GeoData Science track).

## Workspace & Asset Inventory

- **Hosting Setup:** GitHub Pages (`origin`: `https://github.com/rabsss/Personal_website.git`, `CNAME`: `rabinapoudyal.com.np`).
- **Present in Repo:**
  - `assets/images/profile-portrait.jpg` (copied safely from `assets/img/profile1.jpg`)
  - `assets/logos/eu-cofunded.jpg` (Co-funded by the European Union logo)
  - `assets/logos/plus-salzburg.png` (Paris-Lodron University of Salzburg logo)
  - `assets/logos/ubs-france.png` (Université Bretagne Sud logo)
  - `project/final_project.pdf` (Coral Reefs research poster PDF)
  - `project/lulc.pdf` (Kathmandu District LULC *Journal on Geoinformatics* PDF)
  - `assets/img/20240830_160039.jpg` (graduation photo — 6.88 MB, sideways; kept untouched, not embedded until rotated/compressed)
  - `project/uav.pdf` (kept untouched; Rabina Poudyal is not listed as an author on that PDF, so it is not attributed)
- **Still Needed from Owner:**
  - `Poudyal_Rabina_CV.pdf` (place in `assets/documents/` if approved for public CV download)
  - Official **CDE circular programme logo** (and Palacký University Olomouc logo, if you wish to show all 3 consortium universities alongside PLUS and UBS)
  - Semester 1 course names, slides/reports, and personal reflections (`cde-journey/semester-1.html`)
  - Confirmed **KLL** full organisation name and responsibilities (`March–May 2024` Geospatial Analyst Intern)
  - Paper link/DOI for *RMUTL Engineering Journal* Mekong River NDTI (December 2025)
  - Project screenshots/maps, conference photos/slides, and ICIMOD/OSM certificate classifications
  - Confirmation of exact final hostname (`rabinapoudyal.com.np` vs. subdomain such as `cde.rabinapoudyal.com.np`)

## Folder Structure

```text
/
├── index.html                  # Home: Intro, Portrait, Quick Links, Selected Work & Publications
├── about.html                  # About Me, Research Interests, Education, Career Timeline
├── contact.html                # Email (mailto:), LinkedIn, GitHub
├── cde-journey/
│   ├── index.html              # CDE Progression Overview (Semesters 1–4, Placement)
│   ├── semester-1.html         # Semester 1 Coursework & Reflection Template
│   └── thesis.html             # Future Master's Thesis Placeholder
├── previous-work/
│   ├── index.html              # Professional Experience, Internships (KLL), Filterable Projects
│   ├── geoclimate.html         # GeoClimate / VCSP Hackathon 2025 Case Study
│   ├── flood-landslide-unet.html
│   ├── rusle-kavrepalanchowk.html
│   └── dumpsite-mcda-palpa.html
├── research/index.html         # Publications (expandable citations & PDF/DOI links)
├── engagements/index.html      # Conferences, Workshops, SIPs & Funded Participation
├── awards/index.html           # Awards, Scholarships, Recognitions & Certifications
├── skills/index.html           # Grouped Technical & Language Skills (no percentage bars)
├── css/                        # tokens.css, style.css, components.css, responsive.css
├── js/                         # navigation.js, projects.js, content.js, main.js
└── data/                       # projects.json, publications.json, engagements.json, awards.json
```

## Local Preview & Deployment

- **Local Preview:** Open `index.html` directly in any browser, or run a static server (e.g., `npx serve .` or `python -m http.server 8000`) from the project root.
- **Deployment & Domain Note:**
  - `CNAME` currently points to `rabinapoudyal.com.np`.
  - If you prefer hosting this CDE ePortfolio on a subdomain (e.g., `cde.rabinapoudyal.com.np` or `eportfolio.rabinapoudyal.com.np`), create a separate GitHub Pages repository with its own `CNAME` and add a DNS `CNAME` record pointing that host to `rabsss.github.io`. (Do not modify DNS until you confirm the final hostname.)

## Self-Review Checklist (Mapped to `CDE_ePortfolio_regulations.pdf` & `ePortfolio_assessment_criteria_CDE.xlsx`)

### A. CDE Content Regulations (`CDE_ePortfolio_regulations.pdf`)
- [x] **Web-friendly & Clear Structure:** Short, concise copy with informative headings and consistent navigation across all pages.
- [x] **Funding & Partner University Attribution:** Included *“Co-funded by the European Union. Erasmus Mundus Joint Master (EMJM) ‘Copernicus Master in Digital Earth’: www.master-cde.eu”* with supplied EU, PLUS Salzburg, and UBS logos on `index.html` and `cde-journey/index.html`.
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
