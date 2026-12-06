# AGENTS.md — Project instructions

## Scope

Maintain Task 04, Bekmurat Kobylan Kumisbekuly's KBTU Information Systems portfolio. Follow Task 01 v1.1 (requirements), Task 02 v1.0 (content/privacy) and Task 03 v1.0 (design). The project is a static single-page website. All main sections are required: Home, About Me, Education, Skills, Completed Subjects, Learning Evidence, Achievements, Hobbies, Contact and Privacy, plus header/navigation, language selector and footer.

The student is in the 3rd year, previously attended School No. 222, reports basic Java/C++/Python skills, completed PP1/PP2/ADS, received a KBTU scholarship grant, enjoys football and walking, and aims to become a Java Backend Developer. No completed personal projects or extracurricular activities have been provided. Do not add invented claims.

## Commands

Run from the repository root. No dependencies, build or package installation are required.

```sh
# Preview locally (Python 3 if available).
python -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/ in a browser. Stop with Ctrl+C.

# Optional syntax checks if Node.js is already installed.
node --check js/translations.js
node --check js/main.js

# Inspect version-control changes if a Git repository has been initialized.
git status --short
git diff
git diff --check
```

Use `python3` or `py` if required by the local system. These are instructions for future use, not a record of completed tests. Do not claim a test passed unless it was actually run and evidence is recorded. Do not commit, push or deploy without the user's instruction.

## Coding conventions

- Use semantic HTML landmarks, a single H1, ordered headings, labeled native buttons and links, and stable section IDs (`home`, `about`, `education`, `skills`, `subjects`, `evidence`, `achievements`, `hobbies`, `contact`, `privacy`).
- Keep the default Kazakh HTML content and metadata in sync with `translations.js`. It must work without JavaScript. Do not hide fallback navigation before JS initialization is ready.
- Use `data-i18n` for text, `data-i18n-aria-label` for labels, and identical translation keys for `kk`, `ru`, `en`. Keep CNT-01–CNT-48 references. Translate new interface text in every language; record proposed additions for review.
- Update `document.title`, `meta[name="description"]` and `document.documentElement.lang` together when changing the language. Use `textContent`, not `innerHTML`, for translated text.
- Keep language and menu state in memory. Preserve native anchor navigation; do not reload for language changes.
- Use mobile-first CSS, shared custom properties, Grid/Flexbox, wrapping, visible keyboard focus and reduced-motion preferences. Use readable system fonts, rem units for type, 8px-based spacing and at least 44px interactive control height. Check 320px–1920px widths and 200% zoom.
- Keep color palette: primary #1D4ED8, heading #0F172A, body #475569, background #F8FAFC, surface #FFFFFF, border #CBD5E1. Use sufficient contrast for controls and text. Avoid color-only state cues.
- Use UTF-8, two-space indentation for HTML/JS, consistent CSS formatting, meaningful names and small functions. Use relative paths. Keep source code and documentation separate.
- Preserve FR-01–FR-16, NFR-01–NFR-12, US-01–US-12 and AC-01–AC-27. Update the traceability matrix if implementation changes. Keep existing IDs unchanged.

## Constraints

HTML, CSS and vanilla JavaScript only. No personal photos, databases, authentication, forms collecting visitor data, analytics, cookies, browser persistent storage, external frameworks, unnecessary dependencies or translation APIs. Do not include unsupported achievements, skill percentages, jobs, certificates, code samples or coursework details. Confirm subject summaries against the syllabus before launch.

Do not add private contact details, credentials, tokens, IDs, private academic records or teacher feedback to public files. Do not create a fake GitHub link. Keep `GITHUB_PROFILE_URL` blank until the owner provides and verifies the real profile; verify HTTPS, domain, path and ownership manually. If enabled, update both default HTML and JavaScript according to README. A public profile does not guarantee direct messaging. Use original or authorized assets; a repository license is pending. Use no external fonts or image assets unless the scope is explicitly changed and licensing is reviewed.

## User stories (unchanged IDs)

| ID | Goal | Requirements |
|---|---|---|
| US-01 | View personal information | FR-01, FR-10 |
| US-02 | View education and subject descriptions | FR-02, FR-04, FR-13 |
| US-03 | View basic programming skills | FR-03 |
| US-04 | View achievements and hobbies | FR-05, FR-06 |
| US-05 | View career goal | FR-07 |
| US-06 | Change website language | FR-08, NFR-09 |
| US-07 | Navigate the website | FR-09, NFR-02, NFR-03 |
| US-08 | Use the website on mobile | NFR-01, NFR-02 |
| US-09 | View honest learning evidence | FR-14, NFR-10 |
| US-10 | Open professional GitHub profile | FR-11, NFR-12 |
| US-11 | Read privacy statement | FR-12, NFR-04 |
| US-12 | View matching title and metadata | FR-15, FR-16, NFR-11 |

## Acceptance criteria (planned, not executed)

| AC ID | US ID | Given | When | Then |
|---|---|---|---|---|
| AC-01 | US-01 | Visitor has website URL | Website opens | Full name and introduction appear |
| AC-02 | US-01 | Website is available | Visitor opens it | No login is required |
| AC-03 | US-02 | Website is open | Education is selected | KBTU, Information Systems, 3rd year and School No. 222 appear |
| AC-04 | US-02 | Website is open | Completed Subjects is selected | PP1, PP2 and ADS appear |
| AC-05 | US-03 | Website is open | Skills is selected | Java, C++ and Python appear |
| AC-06 | US-03 | Skills are displayed | Visitor reads them | All three skills are described as basic |
| AC-07 | US-04 | Website is open | Achievements is selected | KBTU scholarship grant appears |
| AC-08 | US-04 | Website is open | Hobbies is selected | Football and walking appear |
| AC-09 | US-05 | Website is open | Career goal is viewed | Java Backend Developer appears as a goal |
| AC-10 | US-06 | Website is open | Kazakh is selected | Visible content is in Kazakh |
| AC-11 | US-06 | Website is open | Russian is selected | Visible content is in Russian |
| AC-12 | US-06 | Website is open | English is selected | Visible content is in English |
| AC-13 | US-07 | Navigation is available | A menu item is selected | Correct section is displayed |
| AC-14 | US-07 | Visitor uses a keyboard | Tab and Enter are pressed | Navigation links can be selected and activated |
| AC-15 | US-08 | Visitor uses a smartphone | Website opens | Layout adjusts to the screen |
| AC-16 | US-08 | Screen width is 320px | Content is viewed | Text is readable without unwanted horizontal scrolling |
| AC-17 | US-08 | Visitor uses a desktop | Website opens | Content fits the desktop layout |
| AC-18 | US-02 | Subjects are displayed | Visitor reads each | Each subject has a short description |
| AC-19 | US-09 | Learning Evidence is displayed | Visitor reads it | Completed coursework is presented as academic learning evidence |
| AC-20 | US-09 | Portfolio content is available | Claims are reviewed | No fabricated projects, experience, certificates or achievements are found |
| AC-21 | US-10 | GitHub URL is not provided | Contact is viewed | No fake or broken placeholder link appears |
| AC-22 | US-10 | Real GitHub URL is supplied and verified | Visitor selects link | Correct public GitHub profile opens (blocked until URL is supplied) |
| AC-23 | US-11 | Website is open | Any supported language is selected | Privacy statement appears in that language |
| AC-24 | US-12 | Website is open | Selected language changes | Browser title and meta description match language |
| AC-25 | US-12 | Language is selected | Document language is inspected | Correct code kk, ru or en is used |
| AC-26 | US-11 | Content is ready | Privacy review is performed | No personal photographs or sensitive information are found |
| AC-27 | US-09 | Content is ready | Copyright review is performed | Third-party content is used only with permission or suitable licensing |

Language names, programming language names, proper names and subject codes can remain in their standard forms across translations. The menu button must work with keyboard and touch; Escape closes it and returns focus. No-JS mode must show default Kazakh content and normal navigation. These are supplemental design checks, not new acceptance criterion IDs.

## Quality gates and checkpoints

- CP-01 Requirements — Task 01 and Task 02 review.
- CP-02 Design — Task 03 review.
- CP-03 Prototype — Task 04 source review and demonstration.
- CP-04 Quality — execute acceptance tests and NFR-01–NFR-12 checks in README; record real results, actual environment and evidence.
- CP-05 Launch — configure and verify InfinityFree HTTPS, real GitHub link and public repository; record actual launch details.

All teacher approvals and feedback are pending unless the student supplies real records. Before any launch, verify all required criteria, complete the privacy and licensing review, confirm translations and course summaries, and document remaining blockers. Keep private feedback outside public source and hosting. Do not misrepresent a prototype as a tested or deployed website.
