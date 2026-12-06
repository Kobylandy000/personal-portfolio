# Task 04 — Vibe-Coded Website Implementation

**Student:** Bekmurat Kobylan Kumisbekuly  
**University:** KBTU  
**Major:** Information Systems  
**Project:** Personal Portfolio Website  
**Version:** 1.0  
**Stage:** CP-03 — Prototype (teacher review pending)

## Overview

A responsive single-page portfolio using HTML, CSS and vanilla JavaScript. It presents the student's education, basic Java, C++ and Python skills, completed PP1, PP2 and ADS subjects, coursework as learning evidence, KBTU scholarship grant, hobbies and career goal. It does not claim completed projects or professional experience.

This implementation follows Task 01 v1.1, Task 02 v1.0 and Task 03 v1.0, including the corrected teacher checkpoint IDs. The design uses a light background, navy text, blue accents and system fonts. Kazakh is the default language. Russian and English are selectable without a reload.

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
- `js/main.js`: reads translation keys, updates text and accessible labels, sets page title, meta description and HTML language, manages the mobile menu and optional GitHub links. Native anchors keep their stable IDs in every language.
- `docs/*.mmd`: editable Mermaid source. Use a Mermaid-compatible editor or viewer; no Mermaid runtime is included in the website.

The selected language and menu state exist only in memory and reset on reload. There is no localStorage, sessionStorage, website-created cookie, analytics, database or external translation API. Hosting services and GitHub may process technical data separately. The default-language HTML and translation data duplicate some text by design; keep both in sync.

## GitHub profile — pending

No GitHub profile URL has been supplied. Both the contact section and footer show a localized unavailable message. No placeholder external link is active. Once the owner supplies the real URL:

1. Verify that it opens the owner's own public GitHub profile via HTTPS.
2. Review the profile for private information and enable two-factor authentication.
3. Set the `GITHUB_PROFILE_URL` constant in `js/main.js` to the verified URL.
4. Check the Contact and footer links in all three languages. Format checks in JavaScript are not proof of ownership. A GitHub profile does not guarantee private messaging.

To make the eventual contact link available with JavaScript disabled, also update the default HTML: add the verified `href` to both `data-github-link` anchors, remove their `hidden` attributes and the `hidden` attribute from `data-github-available`, and add `hidden` to both `data-github-pending` elements. Keep the JS constant and HTML URLs identical. Do not make these changes until the real URL is verified.

## Planned GitHub workflow

Only run the following after reviewing the files for private data. Create the repository yourself and connect it using its actual remote URL. No repository or commits are claimed in this document.

```sh
git init
git status
git add index.html css/style.css js/translations.js js/main.js README.md AGENTS.md .gitignore docs/sitemap.mmd docs/sequence.mmd docs/component.mmd
git diff --cached
git commit -m "Implement portfolio prototype"
```

## Planned InfinityFree deployment

Create a free hosting account and website, then use the hosting file manager or FTP to upload `index.html`, `css/` and `js/` to the website's public document root (normally `htdocs`). Preserve the relative paths and file names. Do not upload private records, repository history, credentials or teacher feedback. Configure HTTPS and verify the public URL and all assets before launch. No deployment has been performed or confirmed.

## Requirements traceability

Existing FR, NFR, US and AC identifiers are unchanged. The tables map requirements to implementation locations and planned verification; they are not test results.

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
| FR-11 | Contact/footer pending states; real URL required | US-10 | AC-21, AC-22 |
| FR-12 | Multilingual privacy section | US-11 | AC-23 |
| FR-13 | Localized subject descriptions | US-02 | AC-18 |
| FR-14 | Learning Evidence section; truthful claims | US-09 | AC-19, AC-20 |
| FR-15 | `document.title` update | US-12 | AC-24 |
| FR-16 | Meta description and `html.lang` updates | US-12 | AC-24, AC-25 |

| NFR | Design / implementation | Planned verification |
|---|---|---|
| NFR-01 Responsiveness | CSS flexible grids and wrapping | Inspect widths 320, 390, 768, 1024, 1440, 1920px; no unwanted horizontal scroll |
| NFR-02 Usability | Simple navigation, readable typography, headings | Manual navigation and usability review; mobile menu requires opening first |
| NFR-03 Accessibility | Semantic landmarks, keyboard controls, skip link, visible focus, contrast palette | Keyboard, screen reader, 200% zoom, contrast checks; normal text at least 4.5:1 |
| NFR-04 Privacy | No photos, sensitive data, visitor forms or tracking code | Content/source review; AC-23, AC-26 |
| NFR-05 Security | No credentials, textContent, HTTPS profile URL restrictions | Check repository history, hosting HTTPS and URL ownership before launch |
| NFR-06 Performance | Small static files, no external dependencies | Mobile Lighthouse LCP target at most 2.5s on hosted site |
| NFR-07 Maintainability | Separate files, shared CSS, consistent translation keys | Source code review |
| NFR-08 Compatibility | Standard HTML/CSS/JS | Check Chrome, Firefox and Edge |
| NFR-09 Localization | Complete translation dictionary, localized controls | Review all languages; AC-10–AC-12 |
| NFR-10 Ethics and copyright | Factual content, original styles, no copied assets | Review syllabus, claims and licenses; AC-20, AC-27 |
| NFR-11 Metadata quality | UTF-8, localized title/description/lang, viewport | Inspect document head and language; AC-24, AC-25 |
| NFR-12 External link safety | Verified HTTPS profile required before activation | AC-21 now; AC-22 blocked until real URL is supplied and checked |

Full Given/When/Then acceptance criteria are in `AGENTS.md`. The extra fallback and menu checks are supplemental design checks, not new AC IDs.

## Planned quality checks

- Open the page with JavaScript disabled: Kazakh content, all anchors and pending GitHub message must remain available.
- Switch kk → ru → en → kk without reload; inspect all content, navigation, title, meta description, and `html.lang`.
- At mobile widths, open/close the menu using touch and keyboard, select a section, and close with Escape. Resize between desktop and mobile with keyboard focus inside the navigation.
- Check the viewport at 320px and browser zoom at 200%, including long translated labels; run accessibility, contrast, performance and browser compatibility checks.
- Verify no GitHub link is active until the verified profile URL is configured. Review the public profile and privacy statement before launch.
- Compare public content with the Task 02 inventory and confirm subject descriptions against the actual syllabus. Review all translations.

No browser, accessibility, performance, deployment or acceptance test results are recorded. All checks are planned for CP-04.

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

Source files have been prepared. Real GitHub profile URL, hosting URL, subject description confirmation, translation review, actual quality verification and teacher approvals remain pending. No GitHub commits or deployment are claimed. The selected language resets on reload. A single URL with dynamically updated metadata may not be separately indexed for every language. This implementation does not include a Projects section, invented experience or private information.
