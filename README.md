# Personal Portfolio Website — Implementation and Quality Review

**Student:** Bekmurat Kobylan Kumisbekuly  
**University:** KBTU  
**Major:** Information Systems  
**Project:** Personal Portfolio Website  
**Website version:** 1.1 (optimized)  
**Documentation version:** 1.2  
**Stage:** CP-04 — Quality (teacher review pending)  
**Hosting:** InfinityFree — not deployed

## Overview

A responsive single-page portfolio using HTML, CSS and vanilla JavaScript. It presents the student's education, basic Java, C++ and Python skills, completed PP1, PP2 and ADS subjects, coursework as learning evidence, KBTU scholarship grant, hobbies and career goal. It does not claim completed projects or professional experience.

This implementation follows Task 01 v1.1, Task 02 v1.0 and Task 03 v1.0, including the corrected teacher checkpoint IDs. Task 06 records testing and Task 07 records the AI-assisted workflow. The design uses a light background, navy text, blue accents and system fonts. Kazakh is the default language. Russian and English are selectable without a reload.

## Files

```text
personal-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── translations.js
│   └── main.js
├── docs/
│   ├── sitemap.mmd
│   ├── sequence.mmd
│   └── component.mmd
├── README.md
├── AGENTS.md
└── .gitignore
```

## Run locally

No installation, build system or package manager is required. Open `index.html` in a browser, or use a local static server if Python 3 is installed:

```sh
# Run from the personal-portfolio folder.
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, `py -m http.server 8000 --bind 127.0.0.1` is another option. On macOS/Linux, use `python3` if needed. Open <http://127.0.0.1:8000/>. Stop the server with Ctrl+C.

## Architecture

- `index.html`: semantic HTML with all public content in default Kazakh, including metadata and normal anchor links. If JavaScript is disabled, the navigation remains visible and the language controls remain hidden.
- `css/style.css`: responsive Grid/Flexbox layouts, shared cards, system fonts, visible focus and 44px minimum interactive control height. Single column below 600px; flexible two-column sections from 600px; desktop navigation and three subject cards from 1024px. The desktop header can wrap long translations.
- `js/translations.js`: 48 entries for each of `kk`, `ru` and `en`, mapped to CNT-01–CNT-48 from Tasks 02–03. Proper names, course codes and language autonyms are unchanged.
- `js/main.js`: reads translation keys, updates text and accessible labels, sets page title, meta description and HTML language, manages the mobile menu and the owner-supplied GitHub links. Native anchors keep their stable IDs in every language.
- `docs/*.mmd`: editable Mermaid source. Use a Mermaid-compatible editor or viewer; no Mermaid runtime is included in the website.

The v1.1 layout starts with an early JavaScript layout class and CSS-based mobile navigation state, before the header is rendered. The scripts avoid rewriting the default Kazakh text during initialization and use a consistent language-button font weight. If JavaScript is disabled, native anchors and the default Kazakh content remain available. This is the prepared optimization design; the measured local result is recorded below.

The selected language and menu state exist only in memory and reset on reload. There is no localStorage, sessionStorage, website-created cookie, analytics, database or external translation API. Hosting services and GitHub may process technical data separately. The default-language HTML and translation data duplicate some text by design; keep both in sync.

## GitHub profile and repository

- Profile: <https://github.com/Kobylandy000> — supplied by the student; link opening passed in student testing.
- Repository: <https://github.com/Kobylandy000/personal-portfolio>.
- Keep the verified HTTPS profile in `GITHUB_PROFILE_URL` in `js/main.js` and the contact/footer HTML anchors. Keep the HTML and JavaScript values consistent so the link also works without JavaScript. A profile link does not guarantee private messaging.
- If the URL becomes unavailable, restore the localized pending state; never create a fake profile link. AC-21 remains valid for that condition, and AC-22 applies now.
- Review the public profile for unnecessary personal data. Two-factor authentication and strong passwords are recommended; their setup is not verified in this report.

## Git history (student-reported)

| Commit | Message |
|---|---|
| `6fc7a44` | Implement personal portfolio website |
| `04eb660` | Optimize layout stability and reduce CLS |

These are the actual commit identifiers supplied by the student. This documentation update does not create another commit or change the remote repository. To inspect or prepare future changes, run from the repository root:

```sh
git status --short
git log --oneline -5
git diff
git diff --check
```

Review files for private information before staging or committing. Do not commit, push or deploy without the owner's instruction.

## Planned InfinityFree deployment

Create a free hosting account and website, then use the hosting file manager or FTP to upload `index.html`, `css/` and `js/` to the website's public document root (normally `htdocs`). Preserve the relative paths and file names. Do not upload private records, repository history, credentials or teacher feedback. Configure valid HTTPS, HTTP-to-HTTPS redirection, and verify the public URL and all assets before launch. Inspect actual response headers for CSP and HSTS; confirm host support before enabling them. Use a restrictive same-origin policy compatible with the website and verify that hosting features still work. Enable HSTS only after reliable HTTPS is confirmed. If headers are unavailable on the hosting account, document the limitation. No InfinityFree deployment has been performed.

## Requirements traceability

Existing FR, NFR, US and AC identifiers are unchanged. The tables map requirements to implementation locations and verification methods; actual local results and remaining checks are recorded separately below.

| FR | Implementation | User story | Acceptance criteria |
|---|---|---|---|
| FR-01 | Home and About Me in `index.html` | US-01 | AC-01 |
| FR-02 | Education section | US-02 | AC-03 |
| FR-03 | Basic skills section | US-03 | AC-05, AC-06 |
| FR-04 | PP1, PP2, ADS cards | US-02 | AC-04 |
| FR-05 | Achievements section | US-04 | AC-07 |
| FR-06 | Hobbies section | US-04 | AC-08 |
| FR-07 | Home career goal | US-05 | AC-09 |
| FR-08 | `translations.js`, `main.js`, language buttons | US-06 | AC-10–AC-12 |
| FR-09 | Native anchors, mobile menu | US-07 | AC-13, AC-14 |
| FR-10 | Static public page without authentication | US-01 | AC-02 |
| FR-11 | Contact/footer real HTTPS profile; pending state retained for missing URL | US-10 | AC-21, AC-22 |
| FR-12 | Multilingual privacy section | US-11 | AC-23 |
| FR-13 | Localized subject descriptions | US-02 | AC-18 |
| FR-14 | Learning Evidence section; truthful claims | US-09 | AC-19, AC-20 |
| FR-15 | `document.title` update | US-12 | AC-24 |
| FR-16 | Meta description and `html.lang` updates | US-12 | AC-24, AC-25 |

| NFR | Design / implementation | Planned verification |
|---|---|---|
| NFR-01 Responsiveness (US-08) | CSS flexible grids and wrapping | Inspect widths 320, 390, 768, 1024, 1440, 1920px; no unwanted horizontal scroll |
| NFR-02 Usability | Simple navigation, readable typography, headings | Manual navigation and usability review; mobile menu requires opening first |
| NFR-03 Accessibility | Semantic landmarks, keyboard controls, skip link, visible focus, contrast palette | Keyboard, screen reader, 200% zoom, contrast checks; normal text at least 4.5:1 |
| NFR-04 Privacy | No photos, sensitive data, visitor forms or tracking code | Content/source review; AC-23, AC-26 |
| NFR-05 Security | No credentials, textContent, HTTPS profile URL restrictions | Check repository history and hosted HTTPS; student-supplied profile link tested |
| NFR-06 Performance | Small static files, no external dependencies | Mobile Lighthouse LCP target at most 2.5s on hosted site |
| NFR-07 Maintainability | Separate files, shared CSS, consistent translation keys | Source code review |
| NFR-08 Compatibility | Standard HTML/CSS/JS | Check Chrome, Firefox and Edge |
| NFR-09 Localization | Complete translation dictionary, localized controls | Review all languages; AC-10–AC-12 |
| NFR-10 Ethics and copyright | Factual content, original styles, no copied assets | Review syllabus, claims and licenses; AC-20, AC-27 |
| NFR-11 Metadata quality | UTF-8, localized title/description/lang, viewport | Inspect document head and language; AC-24, AC-25 |
| NFR-12 External link safety | Student-supplied HTTPS profile is active | AC-22 passed by student; AC-21 conditional, not applicable to current configuration |

Full Given/When/Then acceptance criteria are in `AGENTS.md`. The extra fallback and menu checks are supplemental design checks, not new AC IDs.

## Task 06 — Testing and quality assurance

### Environment and evidence

The student performed manual browser checks using local access and mobile Lighthouse on localhost. Mobile viewports: 393 × 852 px and 320 × 700 px. Desktop testing was also performed. Browser version, operating system, test dates, throttling details and repeat count were not supplied. The results are student-reported, not independently rerun here. Evidence IDs E-01–E-20 refer to the Task 06 report; raw screenshots and exported Lighthouse reports were not supplied.

| Test | Requirement / AC | Reported actual result | Status |
|---|---|---|---|
| TC-01 Local opening | FR-10, AC-02 | Website opens locally | PASS |
| TC-02 Kazakh | FR-08, NFR-09, AC-10 | Works | PASS |
| TC-03 Russian | FR-08, NFR-09, AC-11 | Works | PASS |
| TC-04 English | FR-08, NFR-09, AC-12 | Works | PASS |
| TC-05 Desktop | NFR-01, AC-17 | Layout works | PASS |
| TC-06 Mobile 393 × 852 | NFR-01, AC-15 | Layout works | PASS |
| TC-07 GitHub link | FR-11, NFR-12, AC-22 | Correct profile link works | PASS |
| TC-08 Mobile 320 × 700 | NFR-01, AC-16 | Inspected sections work | PASS, limited scope |
| TC-09 Mobile menu and anchors | FR-09, NFR-02, AC-13 | Work | PASS |
| TC-10 Tab / Enter | NFR-03, AC-14 | Work | PASS |
| TC-11 Title, description and HTML language | FR-15, FR-16, NFR-11, AC-24, AC-25 | Work in all three languages | PASS |
| TC-12 No-JS fallback | FR-09, FR-10, FR-11 | Default content, navigation and GitHub link work | PASS |
| TC-13 Storage | NFR-04 | No portfolio data observed in localStorage on localhost; sessionStorage and cookies on file:// | PASS, limited scope |

### Mobile Lighthouse: actual reported measurements

| Metric | Before | After |
|---|---:|---:|
| Performance | 84 | 98 |
| Accessibility | 100 | 100 |
| Best Practices | 77 | 77 |
| SEO | 100 | 100 |
| FCP | 1.2 s | 1.5 s |
| LCP | 1.2 s | 1.5 s |
| TBT | 0 ms | 70 ms |
| Speed Index | 1.2 s | 3.4 s |
| CLS | 0.325 | 0 |

The local CLS target (≤ 0.1) and LCP target (≤ 2.5 s) were met in the reported optimized run. Performance gained 14 points; FCP, LCP, TBT and Speed Index worsened, although all meet the earlier proposed local targets. The result does not guarantee zero CLS on all devices or hosting conditions.

**Defect DEF-01:** high CLS (0.325). Likely cause: late header initialization made the language controls appear and collapsed the visible mobile navigation after initial rendering. The prepared fix established the initial layout before first paint, kept language button widths stable and avoided redundant default translation updates. After optimization the student measured CLS = 0. The exact contribution of each change was not isolated. Local defect retest passed; hosted retest remains pending.

**Issue DEF-02:** Best Practices remains 77. An insecure request to `kaspersky-labs.com` was reported. Local antivirus injection is a possible cause, not confirmed. Inspect the request initiator and compare with a clean browser environment; do not attribute it definitively to either the portfolio or antivirus. HTTPS, CSP and HSTS must be verified on the actual host.

### Regression checks after optimization

Student-reported manual PASS: language switching, mobile menu, GitHub profile link and JavaScript-disabled fallback (E-17). Other initial manual results are not automatically treated as post-optimization regression results.

### Remaining quality checks

- Verify detailed content, subject descriptions against syllabus, learning evidence, privacy statements in every language and copyright (AC-01, AC-03–AC-09, AC-18–AC-20, AC-23, AC-26, AC-27). The functional language tests do not substitute for a content audit.
- AC-21 remains conditional for a missing GitHub URL; not applicable to the current configuration. AC-22 has a student-reported PASS.
- Inspect every section at 320px and additional tablet/desktop widths, long translated text, 200% zoom, screen reader behavior, contrast, focus and Escape key; test Chrome, Firefox and Edge separately. Accessibility 100 is an automated score, not certification.
- Review final code maintainability, repository history, licensing and privacy. No complete formal review is recorded.
- After actual InfinityFree deployment, verify HTTP redirect, valid HTTPS, assets, CSP/HSTS support and response headers, network requests, cookies and storage under the hosted origin. Rerun manual and mobile Lighthouse tests using comparable conditions and record raw reports. Best Practices and hosted verification remain open.

## Task 07 — AI-assisted development workflow

Six actual prompts covered requirements planning, requirements corrections and multilingual content/privacy, software design and UML, implementation, CLS optimization, and testing/AI evaluation documentation. AI generated drafts, source files, design and diagnostic suggestions. The student supplied facts and constraints, corrected requirements and checkpoint numbering, supplied the real GitHub URL, performed manual tests and Lighthouse audits, identified the CLS defect, retested and reported Git commits. The student remains responsible for checking translations, facts, code, licenses and final academic submission. No teacher approval or deployment is claimed. AI use is disclosed; generated artifacts are not evidence of executed tests. Follow `AGENTS.md` and preserve original identifiers.

## Teacher supervision

| ID | Stage | Planned evidence | Actual teacher feedback / approval |
|---|---|---|---|
| CP-01 | Requirements | Task 01 and Task 02 | Pending / not supplied |
| CP-02 | Design | Task 03, wireframes and UML | Pending / not supplied |
| CP-03 | Prototype | Task 04 source code and editable diagrams | Pending / not supplied |
| CP-04 | Quality | Actual test results and privacy review | Pending / not supplied |
| CP-05 | Launch | Live URL, repository and final documentation | Pending / not supplied |

Keep actual meeting dates, comments and changes in a private checkpoint record. Do not invent feedback or publish private teacher records.

## Content ownership and licensing

Personal facts are supplied by the student. Subject descriptions are general summaries pending syllabus confirmation; coursework is not independent evidence of mastery. Translations and code are AI-assisted drafts requiring student review. No external photos, logos, fonts, analytics, frameworks or icon assets are included. System fonts are used without distributing font files. Mermaid is used only for editable documentation. No source-code license has been selected; add a LICENSE only after the owner decides. Do not apply a software license to personal data or materials the student does not own.

## Current status and limitations

Source files were implemented and optimized; the student reports two commits and the local tests above. The GitHub link is no longer pending. InfinityFree deployment, hosted verification, full content and translation review, subject description confirmation, source-code licensing decision and teacher approvals remain pending. Best Practices remains 77 and the insecure request source is unconfirmed. No hosted results are claimed. The selected language resets on reload. A single URL with dynamically updated metadata may not be separately indexed for every language. This implementation does not include a Projects section, invented experience or private information.
