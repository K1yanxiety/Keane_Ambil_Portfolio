# Keane Ambil — Developer Portfolio

A responsive, single-page developer portfolio built with HTML, CSS, and vanilla JavaScript. It presents my background, education, technical proficiencies, selected projects, project experience, certificates, and contact information.

Developed for **IT110 — Web Systems and Technologies** at **Caraga State University**.

## Developer Information

| Detail | Information |
|---|---|
| Name | Keane Jon D. Ambil |
| Program | Bachelor of Science in Information Technology |
| Section | IJY11 |
| University | Caraga State University |
| Instructor | Kier Patrick Empang |
| Academic Year | 2026–2027 |

## Project Overview

The portfolio is designed as a lightweight static website. It uses semantic HTML for structure, CSS for layout and responsive styling, and JavaScript for interactive features. The project is maintained with Git and GitHub.

## Implemented Features

- **Single-page navigation** linking to Home, About, Projects, Experience, Certificates, and Contact.
- **Responsive layout** with a collapsible mobile navigation menu.
- **Dark and light themes**, including saved theme preference through local storage.
- **Circular theme transition** on browsers that support the View Transition API, with a non-animated fallback.
- **Animated particle background** using Particles.js.
- **Interactive dotted portrait** rendered with the Canvas API, with a static image fallback.
- **Technical proficiency cards** grouped into Web Development, UI/UX and Digital Design, Development and Deployment, and Development and Productivity Tools.
- **Project gallery** featuring Forest Shield and FindBack with live website links, plus Chi-Pharmakon System with an email inquiry link.
- **Project experience section** describing selected project roles.
- **Certificate gallery** with four certificate images and a full-size preview dialog, with direct-image fallback.
- **Accessibility considerations**, including a skip-to-content link, descriptive image text, visible keyboard focus, reduced-motion handling, and keyboard-aware scroll reveals.
- **One-time scroll-reveal animations** across the portfolio sections, with staggered entrances and reduced-motion support.
- **Automatic copyright year** in the footer.

> The project carousel was intentionally removed to keep the page simpler and more focused. The project showcase is presented as a static gallery.

## SEO and Social Sharing

The production site uses `https://dockiyan.vercel.app/` as its canonical URL.

- Canonical URL prevents alternate URL variants from being treated as separate preferred pages.
- Open Graph metadata provides title, description, site name, URL, locale, and a portrait image for link previews.
- X (Twitter) summary-card metadata uses the same portrait image and descriptive alternative text.
- `favicon.svg` provides a scalable browser-tab icon.
- `robots.txt` allows public crawling and points crawlers to the sitemap.
- `sitemap.xml` lists the single-page portfolio URL.

The social preview currently uses the existing portrait illustration (`images/portrait.webp`). A dedicated landscape share graphic can be added later if a wider social preview is desired.

## Technology Stack

| Technology / Tool | Use |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Layout, responsive styling, themes, and transitions |
| JavaScript (vanilla) | Navigation, theme behavior, and interactive features |
| Canvas API | Dotted portrait rendering |
| Web Storage API | Remembering the selected theme |
| View Transition API | Circular theme transition where supported |
| Particles.js | Animated hero background |
| Google Fonts — Manrope | Website typography |
| Git | Local version control |
| GitHub | Source-code repository |
| Visual Studio Code | Development environment |
| Vercel | Static hosting and production deployment (`https://dockiyan.vercel.app/`) |

The website does not require a package installation or build step. Google Fonts and Particles.js are loaded from external CDNs, so those resources require an internet connection.

## Project Structure

```text
Keane_Ambil_Portfolio/
├── css/
│   ├── interactions.css
│   └── style.css
├── docs/
│   ├── requirements.md
│   └── testing-and-evaluation.md
├── images/
│   ├── cert-css.webp
│   ├── cert-cybersecurity.webp
│   ├── cert-html.webp
│   ├── cert-javascript.webp
│   ├── chi-pharmakon-dashboard.webp
│   ├── chi-pharmakon.svg
│   ├── findback-homepage.webp
│   ├── findback.svg
│   ├── forest-shield-dashboard.webp
│   ├── forest-shield.svg
│   └── portrait.webp
├── js/
│   ├── interactions.js
│   ├── portrait-data.js
│   └── script.js
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .gitignore
├── CHANGELOG.md
├── README.md
└── index.html
```

## Run Locally

### Requirements

- A computer with a modern web browser.
- Visual Studio Code (recommended).
- The Live Server extension for Visual Studio Code (recommended).
- An internet connection for external CDN resources.

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/K1yanxiety/Keane_Ambil_Portfolio.git
   ```

2. Open the project folder:

   ```bash
   cd Keane_Ambil_Portfolio
   ```

3. Open the folder in Visual Studio Code:

   ```bash
   code .
   ```

4. Open `index.html` with the Live Server extension.

No npm installation, framework setup, or build command is required.

## Project Showcase

### Forest Shield

An incident reporting and monitoring concept designed to help surface forest concerns and support clearer field response.

**Live website:** https://forestshield.netlify.app/ — the portfolio project card opens this website in a new tab.

### FindBack

A lost-and-found web application concept focused on posting and browsing misplaced items and reconnecting people with their belongings.

**Live website:** https://findbackf.netlify.app/ — the portfolio project card opens this website in a new tab.

### Chi-Pharmakon System

An organizational finance management system concept focused on clear records, organized workflows, and a practical interface.

Chi-Pharmakon does not currently have a hosted website. Its portfolio card remains a project showcase with an email inquiry link; it does not claim to provide a live demo.

All three project cards use optimized screenshots of their actual interfaces. The Chi-Pharmakon dashboard screenshot contains sample financial figures and an account-role label; confirm that these are demonstration data and approved for public display before deployment. The two live-project links open in a new tab and use `rel="noopener noreferrer"`.

## Testing Status

The repository's static source inspection recorded **9 of 9 checks passed**. The student also reported that all **12 manual functional test groups (64 individual checklist items)** passed in the local browser, and responsive viewport checks passed at six viewport sizes.

These manual results are recorded as student-reported outcomes. They have not been independently captured as browser logs or screenshots. Responsive viewport emulation is not equivalent to testing on separate physical devices.

See [docs/testing-and-evaluation.md](docs/testing-and-evaluation.md) for the test cases, recorded results, evidence limitations, and remaining evaluation tasks.

## Remaining Tasks

- [x] Complete the six accessibility audit stages (AX-01 through AX-06); manual results were reported passed by the student.
- [x] Add canonical URL, Open Graph metadata, X summary-card metadata, SVG favicon, robots.txt, and sitemap.xml.
- [ ] Run Lighthouse on desktop and mobile; record actual Performance, Accessibility, Best Practices, and SEO scores.
- [ ] Verify the canonical URL, favicon, robots.txt, sitemap.xml, and social preview against the deployed Vercel site.
- [ ] Test in Microsoft Edge, Mozilla Firefox, and Safari where available.
- [ ] Re-test the Forest Shield and FindBack live project-card links after the latest portfolio update.
- [ ] Review the public repository for accidentally committed credentials or secrets.
- [ ] Confirm that the Chi-Pharmakon screenshot contains only demonstration data approved for public display.
- [ ] Confirm the dates and role descriptions in the Project Experience section.
- [ ] Save browser screenshots, console evidence, and Lighthouse reports for the final submission.
- [ ] Complete the remaining technical documentation and prepare the project demonstration.

## Deployment

The site is deployed as a static website on Vercel at **https://dockiyan.vercel.app/**. It can be deployed directly from the GitHub repository without a build command. The domain was supplied by the developer; the SEO endpoints and social preview still require live deployment verification.

## Development Notes

The portfolio was developed progressively:

1. Repository initialization and requirements planning.
2. HTML structure for the portfolio sections.
3. CSS styling and responsive layouts.
4. JavaScript interactions and visual refinements.
5. Documentation, testing, and deployment preparation.

Changes are tracked in the repository's Git commit history. See [CHANGELOG.md](CHANGELOG.md) for recorded project milestones.

---

**IT110 — Web Systems and Technologies**  
**Caraga State University · Academic Year 2026–2027**
