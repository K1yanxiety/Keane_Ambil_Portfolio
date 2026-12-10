# Software Requirements Specification

## 1. Project Information

- Project: Keane Ambil Developer Portfolio
- Developer: Keane Jon D. Ambil
- Course: IT110 - Web Systems and Technologies
- Section: IJY11
- Instructor: Kier Patrick Empang
- Version: 1.3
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
| FR-01 | The website shall display the developer's name, portrait, and introduction. | High | Implemented; initial loading and portrait behavior reported passed in local browser testing |
| FR-02 | The website shall provide navigation to its main sections. | High | Implemented; all six navigation targets reported passed |
| FR-03 | The website shall display personal and educational information. | High | Implemented in source; factual content review remains |
| FR-04 | The website shall showcase categorized technical proficiencies. | High | Implemented in source; responsive layout checked during viewport testing |
| FR-05 | The website shall display at least three projects with descriptions and images. | High | Three project entries and screenshot assets present; gallery tests reported passed |
| FR-06 | The website shall provide relevant project links where available. | High | Forest Shield and FindBack cards link to their supplied live websites in new tabs; Chi-Pharmakon retains an email inquiry link because it has no hosted website. Re-test the updated card links in the browser. |
| FR-07 | The website shall display project experience. | Medium | Implemented in source; confirm dates and role descriptions before submission |
| FR-08 | The website shall display certificates with preview functionality. | Medium | Four certificate assets and preview functionality present; all eight preview checks reported passed |
| FR-09 | The website shall allow switching between dark and light themes. | Medium | Implemented; theme switching and transition checks reported passed |
| FR-10 | The website shall retain the selected theme using browser storage. | Medium | Implemented; Local Storage and new-tab persistence checks reported passed |
| FR-11 | Project carousel | Medium | Removed from scope by design decision; not part of the final implementation |
| FR-12 | The website shall display an animated particle background. | Low | Implemented; six particle behavior checks reported passed |
| FR-13 | The website shall provide an interactive portrait presentation. | Low | Canvas portrait and static fallback implemented; six portrait checks reported passed |
| FR-14 | The website shall provide contact information and contact links. | High | Email and GitHub links implemented; six contact-link checks reported passed |
| FR-15 | The website shall provide collapsible navigation on smaller screens. | High | Implemented; five mobile navigation checks reported passed |

## 6. Non-Functional Requirements

| ID | Category | Requirement | Verification status |
|---|---|---|---|
| NFR-01 | Responsiveness | The layout shall adapt to screen widths from 360px to 1920px without unintended horizontal scrolling. | Six responsive viewport sizes and horizontal-overflow checks reported passed using browser emulation; physical-device testing not recorded |
| NFR-02 | Performance | The homepage shall target a loading time of three seconds or less under simulated 4G conditions. | Not yet measured; Lighthouse pending |
| NFR-03 | Compatibility | The website shall support modern versions of Chrome, Edge, Firefox, and Safari. | Chrome-based local testing reported passed; Edge, Firefox, and Safari testing pending |
| NFR-04 | Accessibility | Informative images shall have alternative text and interactive elements shall support keyboard navigation. | Image alt attributes passed static inspection; some keyboard and reduced-motion behaviors reported passed; full accessibility audit pending |
| NFR-05 | Readability | Normal text shall target a minimum contrast ratio of 4.5:1. | Contrast measurement pending |
| NFR-06 | Maintainability | HTML, CSS, JavaScript, and image assets shall be organized into appropriate files and folders. | Implemented in repository structure |
| NFR-07 | Reliability | Navigation, images, and available external links shall function without errors. | Core local browser tests reported passed; production and full console/network verification pending |
| NFR-08 | Security | The public repository shall not contain passwords, private credentials, or secret keys. | Repository security review pending |
| NFR-09 | Availability | The website shall be accessible through a public deployment URL. | Vercel production URL not yet verified |
| NFR-10 | Usability | The interface shall provide consistent navigation, readable typography, and clear interactive controls. | Core navigation and interaction tests reported passed; formal usability evaluation pending |

## 7. Constraints

- The website uses client-side web technologies.
- The project is designed for static hosting.
- External CDN resources require an internet connection.
- Development must meet the IT110 submission deadline.
- The implementation must satisfy the applicable IT110 portfolio rubric.

## 8. Acceptance Criteria

The project is ready for final submission when:

- All in-scope website sections are present.
- Core local functional tests are completed and documented.
- Responsive viewport checks are completed and documented.
- Accessibility and contrast audits are completed with actual results.
- Desktop and mobile performance results are measured and recorded.
- Cross-browser checks are completed where browsers are available.
- The public repository is accessible and has been reviewed for accidental secrets.
- The deployed website is publicly accessible and its URL is recorded.
- The Chi-Pharmakon screenshot is confirmed safe and approved for public display.
- Project experience dates and role descriptions are confirmed.
- Technical documentation is completed.
- The website is ready for a live demonstration.

## 9. Change Record

- Version 1.0: Initial requirements specification.
- Version 1.1: Updated the scope to match the current single-page portfolio; removed the project carousel from scope and added implementation and verification status notes.
- Version 1.2: Updated asset status after adding all four certificate images and the three project screenshots; recorded static source-check results and retained browser testing as pending.
- Version 1.3: Recorded the student's reported passing results for all 12 functional test groups and six responsive viewport sizes; clarified remaining accessibility, performance, cross-browser, security, and deployment checks.

## 10. Current Verification Summary

The repository contains the six main page sections, categorized technical proficiency cards, three project screenshots, four certificate image assets, theme logic, particle and portrait scripts, and certificate preview logic.

The recorded static source inspection passed all nine checks. The student subsequently reported that all 12 manual functional test groups (64 individual checklist items) passed in the local browser. The student also reported passing responsive viewport checks at 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900, and 844 × 390, including horizontal-overflow checks. After that test cycle, the Forest Shield and FindBack project cards were updated with their supplied live website URLs. The updated external-link behavior requires a focused browser retest. Chi-Pharmakon has no hosted website and therefore retains its email inquiry link.

These manual outcomes are recorded as student-reported results; browser logs and screenshots have not yet been attached. Responsive viewport emulation does not establish testing on separate physical devices.

Remaining verification tasks:

- Complete a full accessibility audit, including keyboard-only operation, skip link, focus visibility, semantic structure, screen-reader reading order, and color contrast.
- Run Lighthouse on desktop and mobile; record actual performance, accessibility, best-practices, and SEO scores and metrics.
- Test in Edge, Firefox, and Safari where available.
- Verify the Vercel production deployment and record its public URL.
- Review the public repository for accidentally committed credentials or secrets.
- Confirm that the Chi-Pharmakon screenshot contains only approved demonstration data.
- Confirm project experience dates and role descriptions.
- Save browser screenshots, console evidence, and Lighthouse reports for the final submission.
