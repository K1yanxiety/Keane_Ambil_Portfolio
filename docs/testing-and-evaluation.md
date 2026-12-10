# Testing and Evaluation Report

## 1. Project Information

- Project: Keane Ambil — Developer Portfolio
- Course: IT110 — Web Systems and Technologies
- Developer: Keane Jon D. Ambil
- Section: IJY11
- Repository: https://github.com/K1yanxiety/Keane_Ambil_Portfolio
- Evaluation record date: December 10, 2026
- Evaluation stage: Source-code inspection completed; browser and deployment testing pending

## 2. Evaluation Method

Testing is divided into two stages:

1. **Static source inspection:** checks that can be verified from the committed repository without running the website.
2. **Manual browser and deployment testing:** checks that require opening the website in a browser, interacting with it, or testing its deployed URL.

A feature is not marked as browser-tested merely because its HTML, CSS, or JavaScript is present in the repository. Lighthouse scores, load times, compatibility results, and interaction outcomes must be recorded only after the corresponding tests are run.

## 3. Static Source Inspection

The following checks were performed against the GitHub `main` branch on December 10, 2026.

| Test ID | Check | Expected result | Observed result | Status |
|---|---|---|---|---|
| ST-01 | Main page sections | Home, About, Projects, Experience, Certificates, and Contact are present. | All six section IDs were found. | PASS |
| ST-02 | Internal navigation targets | Every in-page navigation target points to an existing element ID. | No broken internal anchor targets were found. | PASS |
| ST-03 | HTML IDs | Each element ID is unique. | No duplicate IDs were found. | PASS |
| ST-04 | Image alternative text | Every `img` element has an `alt` attribute. | All eight image elements have an `alt` attribute. | PASS |
| ST-05 | Local asset references | Referenced local image, CSS, and JavaScript files exist in the repository. | All 17 checked local asset references exist. | PASS |
| ST-06 | Certificate assets | The four certificate image files are present. | HTML, CSS, JavaScript, and Cybersecurity certificate files are present. | PASS |
| ST-07 | JavaScript syntax | The main script, interaction script, and portrait data script parse without syntax errors. | All three files passed JavaScript syntax parsing. | PASS |
| ST-08 | Carousel removal | The removed carousel is not present in the current implementation. | No carousel references were found in the inspected HTML, CSS, and JavaScript files. | PASS |
| ST-09 | Project screenshot assets | The three project screenshot files are present and valid image assets. | Forest Shield, FindBack, and Chi-Pharmakon WebP assets are present. | PASS |

### Static inspection note

ST-05 confirms the files exist in the repository; it does not prove that a browser successfully loads every file from the deployed website. ST-07 confirms syntax parsing; it does not prove that every interaction works at runtime.

The Chi-Pharmakon project card now references `images/chi-pharmakon-dashboard.webp`. Confirm that the screenshot contains only demonstration data approved for public display before publishing the site.

## 4. Manual Functional Testing

Run these tests using the local website opened through VS Code Live Server. Record the actual result after each test.

| Test ID | Feature | Test procedure | Expected result | Status |
|---|---|---|---|---|
| FT-01 | Initial page load | Open `index.html` through Live Server. | The page loads with no broken layout or missing primary content. | NOT RUN |
| FT-02 | Main navigation | Select Home, About, Projects, Experience, Certificates, and Contact. | Each link scrolls to the correct section. | NOT RUN |
| FT-03 | Theme switching | Toggle from light to dark, then back to light. | Colors and theme switch update correctly in both directions. | NOT RUN |
| FT-04 | Theme persistence | Select a theme, refresh the page, and reopen it. | The selected theme is retained. | NOT RUN |
| FT-05 | Theme transition fallback | Test with reduced motion enabled or in a browser without View Transition API support. | Theme changes without requiring the circular animation. | NOT RUN |
| FT-06 | Mobile navigation | At a viewport narrower than 900px, open and close the menu. | Menu visibility and `aria-expanded` state update correctly. | NOT RUN |
| FT-07 | Mobile navigation keyboard behavior | Open the mobile menu and press Escape. | Menu closes and focus returns to the menu button. | NOT RUN |
| FT-08 | Project screenshots | Inspect all three project cards. | Forest Shield, FindBack, and Chi-Pharmakon screenshots load with consistent proportions. | NOT RUN |
| FT-09 | Project inquiry links | Activate each project email link. | The default email application opens with the correct subject. Do not send a message during testing. | NOT RUN |
| FT-10 | Certificate thumbnails | Scroll to the Certificates section. | All four certificate images load without broken-image icons. | NOT RUN |
| FT-11 | Certificate preview | Activate each certificate thumbnail and close the preview. | The correct full-size certificate appears; close restores focus to its thumbnail. | NOT RUN |
| FT-12 | Portrait canvas | Load the page with JavaScript and portrait data available. | The dotted portrait renders without obscuring or removing the fallback unexpectedly. | NOT RUN |
| FT-13 | Portrait fallback | Temporarily block or disable the portrait script and reload. | The static portrait image remains visible. | NOT RUN |
| FT-14 | Particle background | Load the page with internet access. | Particles.js loads and the hero background renders. | NOT RUN |
| FT-15 | Reduced motion | Enable the operating system's reduced-motion preference and reload. | Particle movement and nonessential transitions are reduced or disabled. | NOT RUN |
| FT-16 | Footer year | Inspect the footer. | Copyright year matches the current calendar year. | NOT RUN |
| FT-17 | Contact links | Activate email and GitHub links. | Links open the intended email destination or GitHub profile. | NOT RUN |
| FT-18 | Browser console | Open DevTools Console and reload the page. | No uncaught JavaScript errors or failed local asset requests appear. | NOT RUN |

## 5. Responsive Layout Testing

Test the website using Chrome DevTools responsive mode or physical devices. Check for horizontal overflow, clipped content, overlapping controls, and unreadable text.

| Test ID | Viewport | Areas to inspect | Status |
|---|---:|---|---|
| RT-01 | 360 × 800 | Header, mobile menu, hero, project cards, certificates | NOT RUN |
| RT-02 | 390 × 844 | Theme switch, portrait, skill cards, footer | NOT RUN |
| RT-03 | 768 × 1024 | Navigation, hero columns, project grid, certificate grid | NOT RUN |
| RT-04 | 1024 × 768 | Header spacing, section widths, project cards | NOT RUN |
| RT-05 | 1440 × 900 | Overall alignment, whitespace, image proportions | NOT RUN |

Acceptance criteria: no unintended horizontal scrolling; no overlapping or clipped controls; all content remains readable and operable.

## 6. Accessibility Evaluation

| Test ID | Check | Expected result | Status |
|---|---|---|---|
| AX-01 | Keyboard-only navigation | Interactive elements can be reached and operated using the keyboard. | NOT RUN |
| AX-02 | Skip link | Skip-to-content link becomes visible on keyboard focus and moves focus to the main content. | NOT RUN |
| AX-03 | Visible focus | Focus indicators remain visible on links and buttons. | NOT RUN |
| AX-04 | Alternative text | Informative images have meaningful alternative text. | STATIC CHECK PASS; manual review pending |
| AX-05 | Reduced motion | Reduced-motion preference is respected. | NOT RUN |
| AX-06 | Color contrast | Text meets WCAG AA contrast targets where applicable. | NOT RUN |
| AX-07 | Certificate dialog | Dialog can be opened and closed by keyboard and focus is restored. | NOT RUN |

Use Lighthouse Accessibility or an accessibility inspection tool for additional checks. Record the tool and results used.

## 7. Performance and Quality Evaluation

Run Lighthouse in Chrome DevTools after the local functional checks pass. Use Navigation mode and record Desktop and Mobile results separately.

| Metric | Desktop result | Mobile result |
|---|---|---|
| Performance score | NOT MEASURED | NOT MEASURED |
| Accessibility score | NOT MEASURED | NOT MEASURED |
| Best Practices score | NOT MEASURED | NOT MEASURED |
| SEO score | NOT MEASURED | NOT MEASURED |
| Largest Contentful Paint (LCP) | NOT MEASURED | NOT MEASURED |
| Cumulative Layout Shift (CLS) | NOT MEASURED | NOT MEASURED |
| Total Blocking Time (TBT) | NOT MEASURED | NOT MEASURED |

Do not enter estimated scores. Save the Lighthouse reports or screenshots as evidence and record the test date, browser, device emulation, and network settings.

## 8. Deployment Verification

Deployment testing cannot be completed until the production Vercel URL is available.

| Test ID | Check | Expected result | Status |
|---|---|---|---|
| DP-01 | Production URL | Public URL loads over HTTPS. | NOT RUN |
| DP-02 | Production assets | Images, stylesheets, scripts, and external resources load. | NOT RUN |
| DP-03 | Production interactions | Navigation, theme switch, mobile menu, and certificate previews work. | NOT RUN |
| DP-04 | GitHub integration | A commit pushed to the connected production branch triggers a deployment. | NOT RUN |
| DP-05 | Mobile production check | Deployed website works at mobile viewport sizes. | NOT RUN |

## 9. Test Environment Record

Complete this section when browser testing is performed.

- Test date:
- Operating system:
- Browser and version:
- Device or viewport:
- Local or deployed URL:
- Network conditions:
- Tester:
- Issues observed:
- Fixes applied:

## 10. Current Evaluation Summary

The source-code inspection passed all nine static checks listed in Section 3. This confirms the expected page structure, internal anchor targets, unique IDs, image alternative-text attributes, local asset references, certificate assets, JavaScript syntax, carousel removal, and project screenshot assets in the repository.

Manual functional testing, responsive testing, accessibility testing, Lighthouse measurement, and production deployment verification remain pending. These results must be completed and documented before final submission.
