# Testing and Evaluation Report

## 1. Project Information

- Project: Keane Ambil — Developer Portfolio
- Course: IT110 — Web Systems and Technologies
- Developer: Keane Jon D. Ambil
- Section: IJY11
- Repository: https://github.com/K1yanxiety/Keane_Ambil_Portfolio
- Evaluation date: December 10, 2026
- Manual test groups: 12 of 12 reported passed
- Individual manual checks: 64 of 64 reported passed
- Static source checks: 9 of 9 recorded passed

## 2. Evaluation Method and Evidence Standard

The evaluation is divided into four areas:

1. **Static source inspection:** checks performed against the repository without relying on browser interaction.
2. **Manual functional testing:** checks performed by the student using the local portfolio.
3. **Responsive viewport testing:** checks performed at specified viewport dimensions using browser responsive emulation.
4. **Remaining quality evaluation:** accessibility, performance, cross-browser, security, and production deployment checks that still require separate evidence.

### Result labels

- **PASS — static:** verified by inspection of repository files.
- **PASS — user-reported:** the student confirmed that the manual test passed in the local browser.
- **PENDING:** not yet tested or not supported by sufficient evidence.

The manual test results below are recorded from the student's confirmations during the testing session on December 10, 2026. The assistant did not independently operate the student's local browser. Browser screenshots, console exports, and automated test logs have not yet been attached to this report. For formal submission, retain screenshots or other evidence from the actual test environment.

## 3. Static Source Inspection

The following checks were recorded against the GitHub `main` branch.

| Test ID | Check | Observed result | Status |
|---|---|---|---|
| ST-01 | Main page sections | Home, About, Projects, Experience, Certificates, and Contact section IDs are present. | PASS — static |
| ST-02 | Internal navigation targets | Navigation targets point to existing element IDs. | PASS — static |
| ST-03 | HTML IDs | No duplicate element IDs were found during inspection. | PASS — static |
| ST-04 | Image alternative-text attributes | All eight inspected image elements have an `alt` attribute. | PASS — static |
| ST-05 | Local asset references | All 17 checked local asset references exist in the repository. | PASS — static |
| ST-06 | Certificate assets | All four certificate image files are present. | PASS — static |
| ST-07 | JavaScript syntax | The main script, interaction script, and portrait data script passed the recorded syntax checks. | PASS — static |
| ST-08 | Carousel removal | No carousel references were found in the inspected implementation files. | PASS — static |
| ST-09 | Project screenshot assets | Forest Shield, FindBack, and Chi-Pharmakon WebP screenshot assets are present. | PASS — static |

Static inspection confirms repository contents and source structure. It does not, by itself, prove that the production deployment loads every resource or that all browser interactions work.

## 4. Manual Functional Testing

The student confirmed that all 12 test groups passed in the local browser.

| Test ID | Feature | Test coverage | Reported result |
|---|---|---|---|
| FT-01 | Initial website loading | Homepage loads; three project screenshots and four certificate images appear without broken-image indicators. | PASS — user-reported |
| FT-02 | Main navigation | Home, About, Projects, Experience, Certificates, and Contact links open the correct sections. | PASS — user-reported |
| FT-03 | Dark/light mode | Light-to-dark and dark-to-light switching, circular reveal, sun/moon icon update, and refresh behavior. | PASS — user-reported |
| FT-04 | Theme persistence | Local Storage returns the expected `dark` and `light` values; preference remains in effect in a new tab. | PASS — user-reported |
| FT-05 | Mobile navigation | Hamburger visibility, menu open/close, link-triggered close, Escape key close, and absence of header overlap. | PASS — user-reported |
| FT-06 | Project gallery | Three images load, cropping and proportions are acceptable, inquiry links work, and mobile gallery layout is usable. | PASS — user-reported |
| FT-07 | Certificate gallery and preview | Four certificates display; titles/details are correct; preview, close button, Escape, backdrop, original-image link, and keyboard behavior work. | PASS — user-reported |
| FT-08 | Interactive portrait | Canvas rendering, pointer interaction, theme adaptation, resizing, reduced-motion behavior, and static fallback. | PASS — user-reported |
| FT-09 | Particle background | Particle visibility and movement, connecting lines, pointer interaction, theme adaptation, and reduced-motion behavior. | PASS — user-reported |
| FT-10 | Contact and external links | Email button, email address, GitHub profile, and three project-specific email inquiry links. | PASS — user-reported |
| FT-11 | Footer and copyright | Copyright text, automatic year, Back to Top link, dark-mode appearance, and mobile layout. | PASS — user-reported |
| FT-12 | Final responsive viewport verification | Six viewport sizes and horizontal-overflow checks. | PASS — user-reported |

### Post-test change: live project destinations

After the original FT-06 project gallery checks were reported passed, the portfolio was updated so the Forest Shield and FindBack project cards open their supplied live websites in a new tab. The live links use `target="_blank"` and `rel="noopener noreferrer"`. Chi-Pharmakon has no hosted website and retains its email inquiry link.

| Test ID | Check | Expected result | Status |
|---|---|---|---|
| FT-06A | Forest Shield live project link | Clicking the Forest Shield card opens https://forestshield.netlify.app/ in a new tab. | PENDING — retest after update |
| FT-06B | FindBack live project link | Clicking the FindBack card opens https://findbackf.netlify.app/ in a new tab. | PENDING — retest after update |
| FT-06C | Chi-Pharmakon no-hosted-site behavior | Chi-Pharmakon does not display a fake live-demo link; its inquiry link opens the email composer. | PENDING — verify after update |

### Functional test count

The 12 test groups contain 64 individual checklist items in total. The student reported all 64 as passed. These are self-reported manual results; they are not automated test-run results or independently captured browser logs.

## 5. Responsive Viewport Testing

The student reported passing the following responsive viewport checks using browser responsive emulation.

| Test ID | Viewport | Main areas checked | Reported result |
|---|---:|---|---|
| RT-01 | 360 × 800 | Header, mobile menu, hero, project cards, certificates | PASS — user-reported |
| RT-02 | 390 × 844 | Theme switch, portrait, skill cards, footer | PASS — user-reported |
| RT-03 | 768 × 1024 | Navigation, hero layout, project and certificate grids | PASS — user-reported |
| RT-04 | 1024 × 768 | Header spacing, section widths, project cards | PASS — user-reported |
| RT-05 | 1440 × 900 | Desktop alignment, whitespace, image proportions | PASS — user-reported |
| RT-06 | 844 × 390 | Landscape layout and navigation usability | PASS — user-reported |
| RT-07 | All six viewport sizes | No unintended horizontal overflow reported. | PASS — user-reported |

**Scope limitation:** These results represent responsive viewport emulation, not tests on six separate physical devices. Physical-device checks are recommended if devices are available.

## 6. Accessibility Evaluation — Remaining Work

Some accessibility-related behaviors were exercised during functional testing, including certificate keyboard interactions and reduced-motion behavior. A complete accessibility audit has not yet been performed.

| Test ID | Check | Current status |
|---|---|---|
| AX-01 | Complete keyboard-only walkthrough of all interactive elements | PENDING |
| AX-02 | Skip-to-content link visibility and focus destination | PENDING |
| AX-03 | Visible focus indicators throughout the site | PENDING |
| AX-04 | Alternative-text attributes | PASS — static attribute check; manual quality review pending |
| AX-05 | Reduced-motion behavior across the entire website | PARTIALLY CHECKED during FT-08 and FT-09; full-site audit pending |
| AX-06 | WCAG color-contrast measurement | PENDING |
| AX-07 | Certificate preview keyboard behavior | PASS — user-reported during FT-07 |
| AX-08 | Semantic structure and screen-reader reading order | PENDING |

Recommended next steps:
- Complete a keyboard-only walkthrough.
- Inspect skip-link behavior and focus visibility.
- Measure text and control contrast against WCAG 2.2 AA targets where applicable.
- Review heading order, landmarks, accessible names, and dialog announcements.
- Use a screen reader for a basic reading-order check if available.

## 7. Performance and Quality Evaluation

### Lighthouse baseline — December 11, 2026

The following results were transcribed from the developer-provided PageSpeed Insights screenshots. They are baseline measurements, not final post-fix results.

**Test configuration**
- Tool: Google PageSpeed Insights / Lighthouse 13.7.0.
- Mobile: emulated Moto G Power; Slow 4G throttling.
- Desktop: emulated desktop; custom throttling.
- Report captured: December 11, 2026, 12:43 AM (GMT+8).
- Real-user field data: unavailable ("No Data").

| Metric | Desktop | Mobile | Assessment |
|---|---:|---:|---|
| Performance score | 86 | 99 | Desktop optimization required |
| Accessibility score | 100 | 100 | Green |
| Best Practices score | 100 | 100 | Green |
| SEO score | 92 | 92 | Further SEO diagnostics remain |
| First Contentful Paint (FCP) | 0.4 s | 1.5 s | Within target |
| Largest Contentful Paint (LCP) | 0.4 s | 1.5 s | Within target |
| Total Blocking Time (TBT) | 0 ms | 0 ms | Within target |
| Cumulative Layout Shift (CLS) | 0.273 | 0.061 | Desktop exceeds 0.1 target; mobile passes |
| Speed Index | 0.4 s | 1.5 s | Within target |

### Desktop CLS diagnosis and corrective change

The desktop Lighthouse "Layout shift culprits" diagnostic attributed a CLS contribution of 0.273 to the hero introduction text and identified a Google Fonts WOFF2 resource as the layout-shift source. The page loads Manrope from Google Fonts with `display=swap`; the late font replacement can change text metrics and move the hero content.

**Corrective change:** The Google Fonts URL was changed to `display=optional` to avoid a late font swap during the initial page load. This is a targeted mitigation; it must not be treated as successful until Lighthouse is rerun.

### Additional Lighthouse opportunities

| Diagnostic | Mobile estimate | Desktop estimate | Note |
|---|---:|---:|---|
| Render-blocking requests | 740 ms | 190 ms | Estimated opportunity, not guaranteed savings |
| Image delivery | 241 KiB | 416 KiB | Estimated opportunity, not guaranteed savings |

### NFR-02 acceptance status

- Mobile Lighthouse baseline meets the recorded FCP, LCP, TBT, CLS, and Speed Index targets.
- Desktop FCP, LCP, TBT, and Speed Index meet the recorded targets, but desktop CLS is above the 0.1 target.
- The Google Fonts loading change requires post-deployment retesting on both mobile and desktop.
- The SRS three-second full-load target is **not yet verified**. Record the Chrome Network Load event from three runs under simulated Fast 4G and report the median.
- Do not mark NFR-02 as passed until the post-fix desktop CLS and three-second full-load measurement are documented.

## 8. Browser Compatibility — Remaining Work

The manual test instructions used Chrome DevTools. The exact Chrome version was not recorded. The following browser checks remain outstanding:

| Browser | Status |
|---|---|
| Google Chrome | Manual functional and responsive checks reported passed; exact version not recorded |
| Microsoft Edge | PENDING |
| Mozilla Firefox | PENDING |
| Apple Safari | PENDING |

Check layout, navigation, theme switching, certificate previews, Canvas portrait, particles, and reduced-motion behavior in each available browser.

## 9. Production Deployment Verification — Remaining Work

A verified production Vercel URL has not yet been recorded in this report.

| Test ID | Check | Expected result | Status |
|---|---|---|---|
| DP-01 | Production URL | Public URL loads over HTTPS. | PENDING |
| DP-02 | Production assets | Images, stylesheets, scripts, and external resources load. | PENDING |
| DP-03 | Production interactions | Navigation, theme switch, mobile menu, and certificate previews work. | PENDING |
| DP-04 | GitHub integration | A commit to the connected production branch triggers a deployment. | PENDING |
| DP-05 | Production mobile check | Deployed website remains usable at mobile viewport sizes. | PENDING |

## 10. Security, Privacy, and Content Review — Remaining Work

- Review the public repository for accidentally committed credentials, tokens, or private information.
- Confirm that the financial figures and account-role label visible in the Chi-Pharmakon screenshot are demonstration data and approved for public display. Redact them if necessary.
- Confirm that all displayed personal contact details are intentionally public.
- Confirm project experience dates, responsibilities, and descriptions before final submission.
- Confirm that project descriptions do not imply public live demos or source repositories where none are linked.
- Check the availability and fallback behavior of external CDN resources, including Particles.js and Google Fonts.

## 11. Test Environment Record

Complete or attach the following details for the final submission evidence:

- Test date: December 10, 2026
- Tester: Student / project developer
- Test mode: Local browser testing and responsive viewport emulation, as reported by the student
- Development preview: VS Code Live Server was the instructed local test environment
- Browser name and exact version: Not recorded
- Operating system version: Not recorded
- Physical devices: Not recorded
- Screenshots, console logs, and Lighthouse exports: Not yet attached to this report

## 12. Final Evaluation Summary

### Completed

- 9 of 9 recorded static source checks passed.
- 12 of 12 manual functional test groups were reported passed by the student.
- 64 of 64 individual manual checklist items were reported passed.
- 6 responsive viewport sizes and the horizontal-overflow check were reported passed. The later project-card URL change requires the three focused FT-06A–FT-06C retests listed in Section 4.

### Still required before claiming complete quality evaluation

1. Finish the accessibility audit: complete AX-05 browser verification and AX-06 semantic HTML review. AX-04 manual verification has been reported passed by the student.
2. Run Lighthouse for desktop and mobile and save actual results.
3. Test in additional browsers, particularly Edge, Firefox, and Safari where available.
4. Verify the production Vercel deployment and record its public URL.
5. Complete the repository security and public screenshot privacy review.
6. Confirm project experience details and preserve browser-test evidence for submission.

**Conclusion:** The portfolio's functional and responsive test groups have been reported passed in the local browser. The project is not yet fully evaluated for accessibility, measured performance, cross-browser compatibility, security, or production deployment. These remaining checks must be completed before describing the project as fully tested or assigning a final quality score.

## 13. Accessibility Audit Progress

Accessibility checks are being recorded separately from the 12 functional test groups. A reported pass in a manual browser check is distinguished from a source-code inspection.

| Audit ID | Area | Evidence / result | Status |
|---|---|---|---|
| AX-01 | Keyboard-only navigation | Student reported all 8 keyboard navigation checks passed. | PASS — user-reported |
| AX-02 | Skip link and focus visibility | Student reported all 7 browser checks passed. | PASS — user-reported |
| AX-03 | Color contrast | CSS color-pair calculations passed WCAG AA for the measured text combinations. Student reported all 8 visual checks passed. Interactive control borders were strengthened. | PASS — measured combinations and user-reported visual checks |
| AX-04 | Image alternative text | Source inspection confirmed all 8 HTML images have alt attributes; decorative particles and theme SVG icons are hidden from assistive technology; the portrait canvas has an accessible name and a descriptive image fallback; certificate preview JavaScript copies the selected thumbnail alt text. Three project screenshot alt descriptions were refined to avoid repeating adjacent project titles. | SOURCE REVIEW COMPLETE — browser/screen-reader verification pending |
| AX-05 | Reduced motion | Not yet tested. | PENDING |
| AX-06 | Semantic HTML and accessible names | Not yet tested as a complete audit. | PENDING |

### AX-04 source review details

- Profile portrait fallback: descriptive alternative text identifies the illustration and its subject.
- Interactive portrait canvas: uses `role="img"` and an accessible label; the canvas remains hidden until initialization succeeds, and the fallback image remains available if initialization fails.
- Forest Shield, FindBack, and Chi-Pharmakon screenshots: each has concise alternative text describing visible interface content.
- Certificate images: each has alternative text identifying the certificate, course, and recipient.
- Decorative particle layer: marked `aria-hidden="true"`.
- Theme switch SVG icons: marked `aria-hidden="true"`.
- Certificate preview: the full-size image receives the selected thumbnail's alternative text when opened.

### AX-04 manual screen-reader verification — student-reported passed

1. Use a screen reader to navigate the hero and confirm that only the visible portrait representation is announced.
2. Navigate the three project cards and confirm the screenshot descriptions are useful and do not create unnecessary repetition.
3. Navigate each certificate link and confirm its accessible name is understandable.
4. Open a certificate preview and confirm the dialog title and full-size certificate image are announced appropriately.
5. Close the preview and confirm focus returns to the certificate link.

**AX-04 status:** The student reported that all seven manual screen-reader verification checks passed.

## 14. AX-05 — Reduced Motion Audit

### Source-code review

| Area | Source behavior inspected | Status |
|---|---|---|
| Theme transition | JavaScript checks `prefers-reduced-motion` and skips the circular View Transition when reduction is requested. | SOURCE REVIEW PASS |
| Particle background | Particle movement and pointer-hover interaction are disabled when reduction is requested. A change listener cancels the prior animation frame and redraws the particles in a still state. | SOURCE REVIEW PASS |
| Interactive portrait | Pointer-driven animation is bypassed while reduced motion is requested. When the preference becomes active, the pending animation frame is cancelled and the portrait resets to its still position. | SOURCE REVIEW PASS |
| CSS hover and component transitions | Later technical-proficiency rules could reintroduce transitions after an earlier reduced-motion declaration. A final CSS safeguard was added after all component styles. | FIX IMPLEMENTED — browser verification pending |
| Smooth scrolling | Reduced-motion safeguard forces automatic scrolling. | FIX IMPLEMENTED — browser verification pending |

### AX-05 browser verification

Complete these checks in a browser after synchronizing the latest CSS:

1. Enable the operating system's reduced-motion preference, then reload the portfolio. Confirm particles remain still and do not react to pointer hover.
2. With reduced motion enabled, move the pointer around the portrait. Confirm the dotted portrait does not shift or animate.
3. With reduced motion enabled, switch between dark and light mode. Confirm the theme changes without the expanding circular transition.
4. Hover over project cards, certificates, skill cards, and skill tags. Confirm there are no animated lifts, scaling, or transitions.
5. Navigate between page sections. Confirm scrolling is not smooth/animated.
6. While the page remains open, disable reduced motion. Confirm particle and portrait motion can resume on subsequent interaction.
7. While the page remains open, re-enable reduced motion. Confirm active particle animation stops and portrait motion resets without requiring a reload.

**AX-05 status:** Source review and CSS correction complete. The student reported that all seven browser verification checks passed, including live preference changes.

## 15. AX-06 — Semantic HTML and Accessible Names

### Static source review

| Check | Source evidence | Status |
|---|---|---|
| Document metadata | HTML5 doctype, `lang="en"`, viewport metadata, descriptive page title, and meta description are present. | PASS — static |
| Landmark structure | A site header, labelled primary navigation, main landmark, labelled content sections, and site footer are present. | PASS — static |
| Section names | Each of the six page sections references its heading using `aria-labelledby`; every referenced heading ID exists. | PASS — static |
| Heading hierarchy | One H1 is present. Section headings use H2, subordinate headings use H3, and proficiency group headings use H4. No heading-level jumps were found. | PASS — static |
| Internal navigation | All in-page fragment links point to existing IDs. No duplicate IDs or broken fragment targets were found. | PASS — static |
| Images | All 8 static HTML images have non-empty descriptive alternative text. | PASS — static |
| Theme control | Theme button exposes a switch role, accessible name, and `aria-checked` state; JavaScript updates the checked state when the theme changes. | PASS — static |
| Mobile navigation | Menu button has an accessible name, `aria-controls`, and `aria-expanded`; JavaScript updates the state and label, closes the menu with Escape, and returns focus to the menu button. | PASS — static |
| Certificate links and preview | Certificate links have unique accessible names. The dynamically created native dialog is labelled by its heading, has a named close button, receives the selected certificate's alternative text, and restores focus to the opening link. | PASS — static |
| Project links | Forest Shield and FindBack originally shared the generic accessible name “View live project.” Distinct accessible labels were added while preserving the visible link text. | FIX IMPLEMENTED — manual AX-06 checks reported passed |
| Forms | No form fields are present in this portfolio page; form-label checks are not applicable. | N/A |

**AX-06 status:** Static source review complete. The student reported that all seven manual browser and screen-reader checks passed.

### AX-06 manual verification

1. Use screen-reader landmark navigation and confirm the banner/header, main navigation, main content, and footer are announced.
2. Open the heading list and confirm one H1 and a logical section/subsection hierarchy.
3. Navigate to the theme control and confirm its switch state changes when toggled.
4. At mobile width, operate the navigation button and confirm its expanded/collapsed state and accessible name update; Escape should close it and return focus to the button.
5. Navigate by links and confirm the Forest Shield and FindBack live project links have distinct accessible names.
6. Open a certificate preview and confirm the dialog title, certificate image description, close button, and original-image link are announced.
7. Close the certificate preview with Escape and confirm focus returns to the certificate link.

## 16. Scroll-Reveal Enhancement Checks

The scroll-reveal enhancement was added after the previously reported 12 functional test groups. Static checks and browser checks are recorded separately.

| Test ID | Check | Evidence / result | Status |
|---|---|---|---|
| SR-01 | JavaScript syntax | The developer's local validation reported that `node --check` completed for both JavaScript files without errors. | PASS — developer-reported static |
| SR-02 | Section coverage | Reveal targets are present in Home, About, Technical Proficiencies, Projects, Experience, Certificates, and Contact. | PASS — static |
| SR-03 | One-time observer behavior | Intersecting targets receive `is-revealed` and are unobserved. | PASS — static |
| SR-04 | Progressive enhancement | Hidden styling requires the runtime `reveal-ready` class; without JavaScript or Intersection Observer support, content remains visible. | PASS — static |
| SR-05 | Reduced-motion behavior | Initialization does not hide content when reduced motion is active; a runtime change to reduce disconnects the observer, reveals targets, and removes `reveal-ready`. | PASS — static |
| SR-06 | Keyboard-focus safeguard | A focused link or button reveals its nearest unrevealed target; `:focus-within` also makes the target visible. | PASS — static |
| SR-07 | Hover compatibility | Reveal movement uses the independent CSS `translate` property, preserving existing card `transform` hover rules. | PASS — static |
| SR-08 | Desktop/mobile visual timing | Verify natural reveal timing, stagger, and layout at desktop and mobile sizes. | PENDING — browser |
| SR-09 | One-time visual behavior | Confirm revealed elements remain visible when scrolling upward and downward again. | PENDING — browser |
| SR-10 | Reduced-motion browser behavior | Confirm no reveal movement occurs with reduced motion enabled, including a preference change during the session. | PENDING — browser |
| SR-11 | JavaScript-disabled behavior | Disable JavaScript and confirm all page content remains visible and usable. | PENDING — browser |
| SR-12 | Theme and hover compatibility | Confirm reveal effects do not interfere with theme switching, project/certificate hover states, or focus indicators. | PENDING — browser |

## 17. SEO Metadata and Search-Crawl Evaluation

### Static source and repository review

| Test ID | Check | Implementation / evidence | Status |
|---|---|---|---|
| SEO-01 | Canonical URL | The document head declares `https://dockiyan.vercel.app/` as the canonical URL. | PASS — static |
| SEO-02 | Open Graph metadata | The page declares website type, site name, title, description, canonical page URL, locale, image URL, image type, dimensions, and image alternative text. | PASS — static |
| SEO-03 | X (Twitter) card | The page declares a summary card, title, description, image URL, and image alternative text. | PASS — static |
| SEO-04 | Favicon | A scalable SVG favicon is linked from the document head. | PASS — static |
| SEO-05 | robots.txt | The file allows public crawling and declares the sitemap URL. | PASS — file review |
| SEO-06 | sitemap.xml | The XML sitemap lists the canonical single-page portfolio URL and its recorded last-modified date. | PASS — file review |
| SEO-07 | Production endpoint availability | Verify the canonical page, favicon, robots.txt, and sitemap.xml over the deployed HTTPS domain. | PENDING — live deployment |
| SEO-08 | Social preview rendering | Verify that supported social platforms retrieve the title, description, and existing portrait image. | PENDING — external preview |
| SEO-09 | Lighthouse SEO score | Run Lighthouse in desktop and mobile configurations and record the actual score and diagnostics. | PENDING — browser audit |

### SEO implementation notes

- Production domain supplied by the developer: `https://dockiyan.vercel.app/`.
- Canonical URL and sitemap use the root page because this portfolio is a single-page website.
- The social preview uses the existing portrait illustration at `/images/portrait.webp` (799 × 1000). It is a portrait-format image rather than a dedicated 1200 × 630 landscape social card; social platforms may crop or display it differently.
- No social account handle was supplied, so no `twitter:site` or `twitter:creator` value was invented.
- Search-engine indexing and rich social previews are not guaranteed by metadata alone. Live endpoint checks and crawler/platform preview checks remain necessary.

**SEO setup status:** Metadata and crawl files implemented in the repository. Live deployment verification and Lighthouse scoring remain pending.

