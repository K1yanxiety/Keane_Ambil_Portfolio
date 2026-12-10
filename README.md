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
- **Project gallery** featuring Forest Shield, FindBack, and Chi-Pharmakon System, with email inquiry links.
- **Project experience section** describing selected project roles.
- **Certificate gallery** with four certificate images and a full-size preview dialog, with direct-image fallback.
- **Accessibility considerations**, including a skip-to-content link, descriptive image text, visible keyboard focus, and reduced-motion handling.
- **Automatic copyright year** in the footer.

> The project carousel was intentionally removed to keep the page simpler and more focused. The project showcase is presented as a static gallery.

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
| Vercel | Intended static-site hosting platform; deployment URL pending verification |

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

### FindBack

A lost-and-found web application concept focused on posting and browsing misplaced items and reconnecting people with their belongings.

### Chi-Pharmakon System

An organizational finance management system concept focused on clear records, organized workflows, and a practical interface.

All three project cards use optimized screenshots of their actual interfaces. The Chi-Pharmakon dashboard screenshot contains sample financial figures and an account-role label; confirm that these are demonstration data and approved for public display before deployment. Project cards currently use email inquiry links; public source-code or live-demo links have not yet been added.

## Requirements and Documentation

The project's initial Software Requirements Specification is available in [docs/requirements.md](docs/requirements.md).

The requirements document records the final scope, including the decision to exclude the project carousel. The source-level checks and pending manual test cases are documented in [docs/testing-and-evaluation.md](docs/testing-and-evaluation.md).

## Remaining Tasks

- [ ] Verify all four certificate previews in a browser.
- [ ] Test the website on desktop and mobile screen sizes.
- [ ] Check navigation, theme switching, portrait behavior, project links, and certificate previews in a browser.
- [ ] Confirm the dates and role descriptions in the Project Experience section.
- [ ] Confirm that the Chi-Pharmakon screenshot contains only demonstration data approved for public display.
- [ ] Run accessibility and performance checks; record actual results rather than estimated scores.
- [ ] Verify the Vercel deployment and add the confirmed public URL here.
- [ ] Complete the technical documentation and prepare the project demonstration.

## Deployment

The site is designed for static hosting. Vercel can deploy it directly from the GitHub repository without a build command. The public deployment URL will be added after deployment has been completed and verified.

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
