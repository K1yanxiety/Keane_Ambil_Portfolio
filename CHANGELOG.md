# Changelog

All significant changes to this project will be documented
in this file.

## [Unreleased]

## 2026-12-11 — Desktop Layout Shift Investigation

#### Changed
- Changed the Google Fonts Manrope loading strategy from `display=swap` to `display=optional` to prevent a late web-font swap from shifting the hero introduction during initial rendering.

#### Performance evidence
- Recorded the first PageSpeed Insights baseline: mobile Performance 99, desktop Performance 86; Accessibility 100, Best Practices 100, and SEO 92 on both.
- Desktop Lighthouse reported CLS 0.273. The Layout Shift Culprits diagnostic associated the shift with the hero introduction text and the Google Fonts WOFF2 resource.
- Mobile Lighthouse reported CLS 0.061, FCP 1.5 s, LCP 1.5 s, TBT 0 ms, and Speed Index 1.5 s.
- Desktop Lighthouse reported FCP 0.4 s, LCP 0.4 s, TBT 0 ms, and Speed Index 0.4 s.

#### Pending
- Re-run desktop and mobile Lighthouse after the font-loading change.
- Verify the desktop CLS falls to 0.1 or less without harming typography or layout.
- Measure the median Chrome Network Load event across three runs under Fast 4G; the full three-second NFR-02 acceptance check is not yet complete.

## 2026-12-10 — SEO Metadata and Search-Crawl Files

#### Added
- Added the canonical production URL, Open Graph metadata, and X (Twitter) summary-card metadata to the document head.
- Used the existing portrait illustration as the social preview image and supplied descriptive image alternative text.
- Added a scalable SVG favicon.
- Added `robots.txt` with public crawling allowed and a sitemap reference.
- Added `sitemap.xml` for the single-page portfolio URL.

#### Documentation
- Recorded the production URL and SEO setup in the README.
- Updated the remaining evaluation tasks to distinguish implemented metadata from pending live Lighthouse and deployment verification.

#### Pending
- Verify the canonical URL, favicon, robots.txt, sitemap.xml, and social preview on the deployed Vercel site.
- Run Lighthouse for desktop and mobile and record actual category scores.

## 2026-12-10 — Scroll-Reveal and AX-06 Semantic Review

#### Added
- Added one-time reveal-on-scroll animations across Home, About, Technical Proficiencies, Projects, Experience, Certificates, and Contact using Intersection Observer.
- Added restrained fade-and-rise transitions with short stagger delays.
- Added a keyboard-focus safeguard so links and buttons inside unrevealed content are revealed before focus is obscured.

#### Accessibility
- Kept content visible when JavaScript or Intersection Observer is unavailable.
- Respected `prefers-reduced-motion` and revealed all content if the preference changes to reduce during a session.
- Preserved existing focus indicators, project hover behavior, theme transitions, navigation, project links, and certificate previews.
- Added distinct accessible names to the Forest Shield and FindBack live project links so they can be distinguished in screen-reader link lists.

#### Semantic source review
- Confirmed document language, title, primary landmarks, section labels, heading hierarchy, internal fragment targets, image alternative text, and accessible names/states for the theme and mobile navigation controls.
- Confirmed the dynamically created native certificate dialog has an accessible title, a named close button, a descriptive preview image, and focus restoration.

#### Pending
- Manual browser verification of scroll reveal timing, one-time behavior, reduced motion, and JavaScript-disabled behavior.
- Manual screen-reader verification of landmarks, controls, project links, and certificate dialog behavior.

## 2026-12-10 — Accessibility AX-05 Reduced Motion

#### Reviewed
- Confirmed the theme switch bypasses the circular View Transition animation when `prefers-reduced-motion: reduce` is active.
- Confirmed the particle background disables particle movement and hover interaction when reduced motion is active, and responds when the preference changes.
- Confirmed the interactive dotted portrait does not respond to pointer movement under reduced motion and cancels/reset its animation when the preference becomes active.
- Identified later technical-proficiency hover rules that could reintroduce transitions after an earlier reduced-motion declaration.

#### Changed
- Added a final reduced-motion CSS safeguard after all component styles. It disables transitions and CSS animations, disables smooth scrolling, and removes hover transforms when reduced motion is requested.

#### Pending
- Browser verification with the operating-system reduced-motion preference enabled and disabled.
- Verify that switching the preference while the page remains open updates particle and portrait behavior without reloading.

## 2026-12-10 — Accessibility AX-04 Source Review

#### Reviewed
- Confirmed all 8 HTML image elements have an `alt` attribute.
- Confirmed the portrait fallback has descriptive alternative text and the interactive canvas has an accessible name.
- Confirmed the decorative particle layer and theme SVG icons are hidden from assistive technology.
- Confirmed the certificate preview script copies the selected certificate thumbnail's alternative text to the full-size preview image.

#### Changed
- Refined Forest Shield, FindBack, and Chi-Pharmakon screenshot alternative text to focus on visible screenshot content without repeating the adjacent project titles.

#### Pending
- Student browser verification of the image descriptions and certificate preview announcements with a screen reader.
- Screen-reader compatibility testing across at least one desktop browser and one mobile platform, if available.

## 2026-12-10 — Live Project Links

#### Changed
- Linked the Forest Shield project card to https://forestshield.netlify.app/.
- Linked the FindBack project card to https://findbackf.netlify.app/.
- Configured both live project links to open in a new tab with `rel="noopener noreferrer"`.
- Kept Chi-Pharmakon as a project showcase with its existing email inquiry link because it has no hosted website.
- Updated the README, requirements specification, and testing report to describe the new destinations.

#### Pending
- Re-test the two live project links and Chi-Pharmakon inquiry behavior in the browser after this update.

## 2026-12-10 — Functional Testing Completion

#### Verified by student-reported manual testing
- Completed all 12 functional test groups, covering initial loading, navigation, themes, theme persistence, mobile navigation, project gallery, certificate previews, interactive portrait, particle background, contact links, and footer behavior.
- Completed responsive viewport checks at 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900, and 844 × 390.
- Reported no unintended horizontal overflow at the tested viewport sizes.
- Recorded 64 individual manual checklist items as passed.

#### Changed
- Updated the testing and evaluation report to distinguish static source checks, student-reported browser results, and pending quality audits.
- Updated the requirements specification and README to reflect the completed local functional and responsive checks.

#### Pending
- Full accessibility and WCAG contrast audit.
- Lighthouse desktop and mobile measurements.
- Cross-browser testing in Edge, Firefox, and Safari.
- Production Vercel deployment verification.
- Repository security review and public screenshot privacy confirmation.
- Capture and retain browser screenshots, console evidence, and Lighthouse reports for submission.

### 2026-12-10 — Portfolio Review and Evaluation Preparation

#### Added
- Added optimized project screenshots for Forest Shield, FindBack, and Chi-Pharmakon.
- Added a testing and evaluation report separating static checks from pending browser tests.

#### Changed
- Connected the Chi-Pharmakon project card to its dashboard screenshot.
- Updated the README and requirements specification to reflect the current assets and implementation.

#### Verified by static inspection
- All local asset references exist in the repository.
- Main navigation targets and HTML IDs are valid and unique.
- All image elements include alternative text.
- JavaScript files pass syntax parsing.
- The carousel is absent from the current implementation.

#### Pending
- Manual browser interaction and responsive testing.
- Accessibility and Lighthouse evaluation.
- Production deployment verification.

### 2026-12-09 — Project Initialization

#### Added
- Initialized the GitHub repository.
- Configured the local development workspace.
- Established project objectives and development roadmap.
- Created the initial README documentation.
- Added Git ignore rules.
- Established the development changelog.

### 2026-12-09 — Requirements Specification

#### Added
- Defined project purpose and scope.
- Identified target users and operating environments.
- Established 15 functional requirements.
- Established 10 non-functional requirements.
- Defined project constraints and acceptance criteria.

#### Changed
- Updated the development roadmap in README.md.