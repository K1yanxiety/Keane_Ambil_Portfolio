# Software Requirements Specification

## 1. Project Information

- Project: Keane Ambil Developer Portfolio
- Developer: Keane Jon D. Ambil
- Course: IT110 - Web Systems and Technologies
- Section: IJY11
- Instructor: Kier Patrick Empang
- Version: 1.2
- Last updated: December 10, 2026

## 2. Purpose and Scope

The portfolio website presents the developer's background, educational information, technical proficiencies, selected projects, project experience, certificates, and contact information through a responsive single-page web interface.

The website is implemented as a static client-side website using HTML, CSS, and JavaScript.

### In Scope

- Personal introduction and portrait
- Educational background
- Categorized technical proficiencies
- Selected project showcase
- Project experience
- Certificate gallery and preview interaction
- Contact information and email inquiry links
- Responsive navigation and layout
- Dark and light theme switching with saved preference
- Animated particle background and interactive portrait
- Static website deployment

### Out of Scope

- User authentication
- Database integration
- Administrative dashboard
- Backend services
- Server-side contact form processing
- Project carousel (intentionally removed from the final design)

## 3. Target Users

- Academic instructors and evaluators
- Internship and OJT coordinators
- Potential employers and recruiters
- Fellow developers and collaborators
- People interested in the showcased projects

## 4. Operating Environment

### Development Environment

- Operating system: Windows
- Code editor: Visual Studio Code
- Version control: Git
- Remote repository: GitHub
- Local preview: Live Server
- Browser inspection: Chrome DevTools

### Target Environment

- Desktop computers and laptops
- Tablets
- Mobile phones
- Modern web browsers with HTML5, CSS3, and JavaScript support

Some visual enhancements use browser APIs such as the View Transition API. A fallback theme switch is provided when that API is unavailable. Google Fonts and Particles.js are loaded from external CDN resources.

## 5. Functional Requirements

| ID | Requirement | Priority | Current status |
|---|---|---|---|
| FR-01 | The website shall display the developer's name, portrait, and introduction. | High | Implemented in source; browser verification pending |
| FR-02 | The website shall provide navigation to its main sections. | High | Implemented in source; browser verification pending |
| FR-03 | The website shall display personal and educational information. | High | Implemented in source |
| FR-04 | The website shall showcase categorized technical proficiencies. | High | Implemented in source |
| FR-05 | The website shall display at least three projects with descriptions and images. | High | Three project entries and optimized screenshot assets are present |
| FR-06 | The website shall provide relevant project links where available. | High | Email inquiry links are present; public demo links are not yet supplied |
| FR-07 | The website shall display project experience. | Medium | Implemented in source; dates and role details should be confirmed |
| FR-08 | The website shall display certificates with preview functionality. | Medium | Four certificate image assets and preview code are present; browser interaction test pending |
| FR-09 | The website shall allow switching between dark and light themes. | Medium | Implemented in source; browser verification pending |
| FR-10 | The website shall retain the selected theme using browser storage. | Medium | Implemented in source; browser verification pending |
| FR-11 | Project carousel | Medium | Removed from scope by design decision; not part of the final implementation |
| FR-12 | The website shall display an animated particle background. | Low | Implemented in source; depends on external Particles.js CDN |
| FR-13 | The website shall provide an interactive portrait presentation. | Low | Canvas implementation and static fallback are present |
| FR-14 | The website shall provide contact information and contact links. | High | Email and GitHub links are present |
| FR-15 | The website shall provide collapsible navigation on smaller screens. | High | Implemented in source; browser verification pending |

## 6. Non-Functional Requirements

| ID | Category | Requirement | Verification status |
|---|---|---|---|
| NFR-01 | Responsiveness | The layout shall adapt to screen widths from 360px to 1920px without unintended horizontal scrolling. | Not yet formally tested |
| NFR-02 | Performance | The homepage shall target a loading time of three seconds or less under simulated 4G conditions. | Not yet measured |
| NFR-03 | Compatibility | The website shall support modern versions of Chrome, Edge, Firefox, and Safari. | Not yet formally tested across browsers |
| NFR-04 | Accessibility | Informative images shall have alternative text and interactive elements shall support keyboard navigation. | Accessibility features are present; audit pending |
| NFR-05 | Readability | Normal text shall target a minimum contrast ratio of 4.5:1. | Contrast audit pending |
| NFR-06 | Maintainability | HTML, CSS, JavaScript, and image assets shall be organized into appropriate files and folders. | Implemented in repository structure |
| NFR-07 | Reliability | Navigation, images, and available external links shall function without errors. | Source image assets are present; browser verification pending |
| NFR-08 | Security | The public repository shall not contain passwords, private credentials, or secret keys. | Repository review pending |
| NFR-09 | Availability | The website shall be accessible through a public deployment URL. | Deployment URL not yet verified |
| NFR-10 | Usability | The interface shall provide consistent navigation, readable typography, and clear interactive controls. | Usability review pending |

## 7. Constraints

- The website uses client-side web technologies.
- The project is designed for static hosting.
- External CDN resources require an internet connection.
- Development must meet the IT110 submission deadline.
- The implementation must satisfy the applicable IT110 portfolio rubric.

## 8. Acceptance Criteria

The project is ready for final submission when:

- All in-scope website sections are present.
- Core interactions have been tested in a browser.
- Responsive layouts have been checked on desktop and mobile.
- Missing certificate image assets have been added or the corresponding entries have been revised.
- The public repository is accessible.
- The deployed website is publicly accessible and its URL is recorded.
- Functional, accessibility, and performance test results are documented using actual observations.
- Technical documentation is completed.
- The website is ready for a live demonstration.

## 9. Change Record

- Version 1.0: Initial requirements specification.
- Version 1.1: Updated the scope to match the current single-page portfolio; removed the project carousel from scope and added implementation and verification status notes.
- Version 1.2: Updated asset status after adding all four certificate images and the three project screenshots; recorded static source-check results and retained browser testing as pending.

## 10. Current Verification Summary

The source repository contains the six main page sections, categorized technical proficiency cards, three optimized project screenshots, four certificate image assets, theme logic, particle and portrait scripts, and certificate preview logic. Static source checks on December 10, 2026 found no missing local asset references, duplicate HTML IDs, broken internal anchor targets, or image elements without alternative text. The three JavaScript files passed syntax parsing.

The following items remain to be verified or completed:

- Verify all four certificate thumbnails and full-size previews in a browser.
- Confirm project experience dates and descriptions.
- Perform browser-based functional and responsive testing.
- Run accessibility and performance audits and record their actual results.
- Confirm the Vercel deployment and public URL.
- Confirm that the Chi-Pharmakon screenshot contains only demonstration data approved for public display.
