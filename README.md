# FileSure

FileSure is a frontend-only company register for **600 fictional Indian companies**. It is built with React, Vite, Tailwind CSS, PapaParse, Fuse.js, Lucide React, and Vitest.

> **Current status: Phase 3 — Premium UI (approved).** The data foundation, search engine, and full interface are implemented: CSS-only hero orb, live search, state/status filters, highlighted result cards, Active-first directory with **Show more**, guidance/no-results states, and an accessible details drawer.

## Project overview

FileSure is a fast, accessible company register for exploring **600 fictional Indian companies**. Users can search by current name, former name, or Company Identification Number (CIN), combine state and status filters, scan highlighted result cards, and open a focused details drawer with the complete CSV record.

The app runs entirely in the browser. It fetches one static CSV file, validates every row, builds a search index once, and keeps all querying local — there is no backend, database, login, or API key.

## Tech stack

| Area | Technology |
| --- | --- |
| Interface | React 19, Vite 8 |
| Styling | Tailwind CSS v4, custom CSS for the CSS-only 3D orb, drawer motion, and reduced-motion modes |
| Data | PapaParse over the static `public/companies.csv` file |
| Search | Fuse.js candidate retrieval plus custom ranking, typo gating, CIN matching, and highlight ranges |
| Fonts and icons | Self-hosted Fraunces and Manrope variable fonts, Lucide React icons |
| Testing and tooling | Vitest, oxlint, Vite production build, Lighthouse |
| Hosting | Vercel static deployment (Vite preset, `npm run build`, output `dist/`) |

No runtime environment variables, backend services, or database are required.

## Screenshots

| Desktop hero (1440) | Search results (1440) | Details drawer (1024) |
| --- | --- | --- |
| [![Desktop hero](docs/screenshots/desktop-1440-hero.jpg)](docs/screenshots/desktop-1440-hero.jpg) | [![Search results](docs/screenshots/desktop-1440-results.jpg)](docs/screenshots/desktop-1440-results.jpg) | [![Details drawer](docs/screenshots/desktop-1024-drawer.jpg)](docs/screenshots/desktop-1024-drawer.jpg) |

| Mobile hero (320×568) | Mobile directory (320) | Mobile details sheet (320) |
| --- | --- | --- |
| [![Mobile hero](docs/screenshots/mobile-320-hero.jpg)](docs/screenshots/mobile-320-hero.jpg) | [![Mobile directory](docs/screenshots/mobile-320-directory.jpg)](docs/screenshots/mobile-320-directory.jpg) | [![Mobile details sheet](docs/screenshots/mobile-320-drawer.jpg)](docs/screenshots/mobile-320-drawer.jpg) |

The screenshots are captured from the production build, using fixed-width preview frames for the labelled viewport sizes.

## Features

**Data foundation (Phase 1)**

- Fetches `public/companies.csv` as a static file — no backend, database, or API keys.
- Parses and validates all seven columns with PapaParse and plain JavaScript.
- Loads **600 valid records** with **0 rejected rows** and exposes the real counts (10 states, 4 statuses, 90 previous names).
- Formats paid-up capital in Indian rupee grouping (for example `₹4,29,00,000`) and dates without timezone shifts.
- Shows dedicated **loading**, **error with details and retry**, and ready states.
- Self-hosts the Fraunces and Manrope variable fonts, so the app makes no third-party font requests.

**Search engine (Phase 2, unchanged)**

- Normalizes current and previous names and treats `Pvt Ltd` and `Private Limited` as equal.
- Searches CINs by exact, prefix, and partial substring match while ignoring spaces, hyphens, and punctuation. Digits are never fuzzy-matched.
- Ranks results by a relevance ladder from exact current name down to gated fuzzy fallback.
- Applies state and status filters with AND logic.
- Returns the full company record, match type, matched field, relevance tier/score, and highlight ranges measured against the original display text.

**Premium UI (Phase 3)**

- Deep navy, forest green, warm off-white, and paper-white palette with Fraunces headings, Manrope body text, and monospace CINs.
- **CSS-only connected-data orb** in the hero: transforms, gradients, opacity, and slow motion, with a compact variant on smaller screens and a static fallback for `prefers-reduced-motion`. No Three.js or WebGL.
- Prominent search input visible immediately, with a clear button, real dataset example chips, and state/status selects.
- **Active-first, then A–Z directory** for an empty query: 12 cards initially, **Show more** adds 12 at a time until all 600 are reachable. Changing the query or filters resets paging to 12.
- **Result cards** show status, highlighted current name, CIN with copy action, state, incorporation date, paid-up capital, previous name when available, match type/field, and **View details**.
- Active filter chips can be removed individually; **Clear filters** and **Clear search** are separate recovery actions. Result counts are announced with `aria-live`.
- **Distinct states:** initial loading skeleton, CSV error with retry, empty-query directory, no search results, no results after filters, generic-query guidance, single-digit CIN guidance, and overly long-query guidance.
- **Accessible details drawer:** shows only the seven CSV fields plus search-match context, with a copy-CIN panel. It traps focus, focuses the close button on open, closes on Escape/overlay/button click, locks background scroll, restores focus to the **View details** trigger, and becomes a full-height sheet on mobile.
- Responsive from 320px upward with no horizontal page overflow, labelled native controls, visible focus styles, a skip link, semantic landmarks, and reduced-motion support.

## Setup

Requires Node.js `^20.19.0` or `>=22.12.0` (Vite 8). Developed and tested on Node 24.

```bash
npm install
npm run dev       # local development server
npm test          # run the automated tests once
npm run lint      # static checks with oxlint
npm run build     # production build in dist/
npm run preview   # preview the production build
```

Open the local URL printed by Vite (normally `http://localhost:5173`) to use the app. For a production check, run `npm run build` followed by `npm run preview`.

## Deployment

**Live demo:** _Deployment link placeholder — the Vercel production URL will be added here after deployment._

Planned Vercel settings for this static Vite app:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** none
- **Production branch:** `main`

## How the data flows

```text
public/companies.csv
        │  fetch() in src/hooks/useCompanies.js
        ▼
parseCompanies(rawCsvText)                 src/lib/csv.js
        │  header check → row validation → clean objects
        ▼
{ companies, warnings, totalRows }
        │
        ├─ loading → LoadingPanel
        ├─ error   → ErrorPanel + retry()
        └─ success
              │
              ├─ createSearchEngine(companies)        src/lib/search.js   (once, useMemo)
              │        │  normalizes + builds Fuse index once
              │        ▼
              │  engine.search(query, { state, status })
              │        │
              │        ▼
              │  { query, mode, total, results, notice }
              │        │
              │        ▼
              └─ ResultsSection  →  ResultCard (highlight, copy CIN)
                       │                 │
                       │                 └─ View details → CompanyDrawer (root of App)
                       └─ Show more uses visibleCount + getNextVisibleCount
```

`App.jsx` owns the UI state only: query, state/status filters (inactive value `'all'`), visible card count, and the active drawer plus its trigger element. It calls `createSearchEngine(companies)` once per successful load and passes the unchanged engine options to `engine.search`. The drawer is rendered at the app root, not via a portal, and stores its trigger in state so no ref is read during render.

### UI components and responsibilities

| File | Responsibility |
| --- | --- |
| `src/App.jsx` | App shell, state wiring, pagination resets, search-engine memoization, skip link, landmarks, drawer state. |
| `src/components/layout/SiteHeader.jsx`, `Brand.jsx` | Header bar, FileSure brand link, live register pill (hidden below `sm` to keep mobile compact). |
| `src/components/hero/Hero.jsx`, `CompanyOrb.jsx` | Headline, dataset-aware description, responsive CSS orb and compact orb, search panel slot. |
| `src/components/search/SearchPanel.jsx` | Labelled search form, clear-search button, state/status selects, example chips. |
| `src/components/ui/FilterSelect.jsx`, `ExampleChips.jsx`, `StatusBadge.jsx` | Reusable native select, real example buttons, status pill with text label. |
| `src/components/results/ResultsSection.jsx` | Heading, live summary, active chips, notice/empty panels, result grid, Show more, end-of-list focus handling. |
| `src/components/results/ResultCard.jsx` | One company card: match badge, highlighted name, CIN panel, facts, previous name, View details trigger. |
| `src/components/ui/HighlightedText.jsx`, `CopyButton.jsx` | Safe `<mark>` slicing from engine ranges; copy-to-clipboard button with success/failure feedback. |
| `src/components/details/CompanyDrawer.jsx` | Accessible dialog, focus trap, Escape/overlay close, focus restore, scroll lock, all CSV fields, copy CIN. |
| `src/components/states/LoadingPanel.jsx`, `ErrorPanel.jsx` | Loading skeleton and CSV failure panel with details and retry. |
| `src/components/layout/SiteFooter.jsx` | Source-data note and real record/state counts. |
| `src/lib/resultLabels.js`, `pagination.js`, `clipboard.js`, `examples.js` | Plain helpers for match labels, 12-card paging, clipboard access, and real example searches. |
| `src/hooks/useCopyToClipboard.js` | Copy state, fallback handling, and live-region announcement text. |

### Project structure

```text
filesure/
├── public/
│   ├── companies.csv                  # unmodified source data (600 records)
│   ├── favicon.svg
│   └── robots.txt
├── docs/
│   └── screenshots/                   # captured Phase 3 validation screenshots
├── src/
│   ├── main.jsx                       # fonts, global CSS, React root
│   ├── App.jsx                        # application shell and UI state
│   ├── styles/
│   │   └── index.css                  # Tailwind import, theme tokens, hero/orb/drawer CSS, reduced motion
│   ├── components/
│   │   ├── details/CompanyDrawer.jsx
│   │   ├── hero/Hero.jsx, CompanyOrb.jsx
│   │   ├── layout/Brand.jsx, SiteHeader.jsx, SiteFooter.jsx
│   │   ├── results/ResultsSection.jsx, ResultCard.jsx
│   │   ├── search/SearchPanel.jsx
│   │   ├── states/LoadingPanel.jsx, ErrorPanel.jsx
│   │   └── ui/CopyButton.jsx, ExampleChips.jsx, FilterSelect.jsx, HighlightedText.jsx, StatusBadge.jsx
│   ├── hooks/
│   │   ├── useCompanies.js            # fetch, parse, expose state, retry
│   │   └── useCopyToClipboard.js      # copy state and announcements
│   └── lib/
│       ├── clipboard.js               # async Clipboard API + legacy fallback
│       ├── constants.js               # expected columns, statuses, CIN pattern
│       ├── csv.js                     # pure parser + validation
│       ├── examples.js                # real dataset example searches
│       ├── format.js                  # pure INR / date / number formatters
│       ├── highlight.js               # match ranges for original display text
│       ├── normalize.js               # name/CIN normalization + search profiles
│       ├── pagination.js              # 12-card paging helpers
│       ├── ranking.js                 # tiers, fuzzy word scoring, tie-breakers
│       ├── resultLabels.js            # human-readable match badges
│       └── search.js                  # createSearchEngine + search routing
├── tests/
│   ├── csv.test.js
│   ├── format.test.js
│   ├── normalize.test.js
│   ├── highlight.test.js
│   ├── ranking.test.js
│   ├── search.test.js                 # regressions against the real 600 records
│   ├── ui-helpers.test.js             # labels, paging, clipboard helpers
│   └── ui.test.jsx                    # SSR component tests over the real dataset
├── index.html
├── package.json
├── vite.config.js                     # React + Tailwind plugins, Vitest include pattern
└── .oxlintrc.json
```

The `src/lib/` modules never import React. They are plain functions, which makes them easy to test and explain: the UI asks the data layer for clean records, and the data layer either returns them, reports rejected rows, or throws a clear import error. The search engine follows the same rule: it accepts clean company objects and returns plain result objects, with no hooks or components involved. Phase 3 added no new runtime dependencies and did not modify the search engine, filters, highlighting ranges, CIN rules, typo handling, duplicate handling, or the CSV.

## Data contract

`public/companies.csv` has exactly this header:

```text
company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
```

| CSV column | App field | Type / rule |
|---|---|---|
| `company_number` | `companyNumber` | String. Must match the 21-character Indian CIN pattern `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`. Must be unique. |
| `name` | `name` | Non-empty string. The current company name. |
| `old_name` | `oldName` | String when present; a blank CSV value becomes `null`. |
| `state` | `state` | Non-empty string. Full Indian state name in this dataset. |
| `incorporated` | `incorporated` | `YYYY-MM-DD` string; must be a real calendar date. |
| `status` | `status` | One of `Active`, `Amalgamated`, `Under Liquidation`, `Strike Off`. |
| `paid_up_capital_inr` | `paidUpCapitalInr` | Positive whole number in INR (stored as a JavaScript number). |

### Validation behaviour

- **Fatal errors:** empty file, structurally malformed CSV (such as an unclosed quote), missing/unexpected columns, or no valid records at all. These throw `CsvImportError`; the UI shows the error panel and a **Try again** button.
- **Row-level problems:** an invalid CIN, duplicate CIN, blank required field, impossible date, unknown status, invalid capital, or wrong number of commas. That row is skipped and recorded in `warnings` with its row number and reasons; valid rows still load.
- **Clean values:** surrounding whitespace is trimmed. A blank `old_name` is stored as `null`, not as an empty label.
- **No silent guessing:** PapaParse runs with `dynamicTyping: false`, so company numbers stay strings and only explicitly parsed fields become numbers.

The actual CSV produces:

```js
{
  companyNumber: 'U16488TG1997PTC100685',
  name: 'Manthan Logistics Private Limited',
  oldName: 'Harbourly Electricals Private Limited',
  state: 'Telangana',
  incorporated: '1997-10-23',
  status: 'Active',
  paidUpCapitalInr: 42900000,
}
```

### Formatting rules

- **INR:** `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })` gives Indian grouping such as `₹4,29,00,000`.
- **Dates:** ISO date strings are formatted in UTC with `en-IN`, for example `23 Oct 1997`. Using UTC avoids a local timezone shifting the day.
- **Missing values:** formatters return an em dash (`—`) instead of `NaN`, `Invalid Date`, or a blank gap.

## Search engine (Phase 2)

The engine lives in `src/lib/` and has no React dependency. Create it once with clean records, then call `search` as often as needed:

```js
import { createSearchEngine } from './lib/search.js'

const engine = createSearchEngine(companies) // normalizes once, builds Fuse index once
const response = engine.search('Manthan Logistics Pvt Ltd', {
  state: 'Telangana',
  status: 'Active',
})
```

### Response shape

```js
{
  query: 'Manthan Logistics Pvt Ltd',        // trimmed input
  normalizedQuery: 'manthan logistics private limited',
  mode: 'directory' | 'name' | 'cin' | 'guidance' | 'invalid',
  total: 7,
  results: [
    {
      company,                               // the untouched validated record
      matchType: 'current-exact',            // see tiers below
      matchedField: 'name',                  // 'name' | 'oldName' | 'companyNumber' | null
      tier: 1000,                            // relevance tier; higher is better
      score: 1000,                           // tie-break score within the tier (Fuse adds < 9 for fuzzy)
      matchIndex: null,                      // CIN substring start, otherwise null
      highlight: {
        field: 'name',                       // field to highlight
        ranges: [{ start: 0, end: 7 }, ...], // [start, end) slices of the ORIGINAL display text
      },
    },
  ],
  notice: null,                              // or { code, message } for guidance/invalid states
}
```

`mode` tells the UI what kind of answer it received: `directory` (empty/punctuation-only query), `name`, `cin`, `guidance` (legal-word-only or single-digit query), or `invalid` (longer than 100 characters). A no-result name search is still `mode: 'name'` with `total: 0` and `notice: null`.

### Name normalization (`src/lib/normalize.js`)

Original strings are never changed. Each name gets a profile with the original text, display tokens (with start/end positions), a canonical string, and a core name:

- Lowercase; `&` becomes `and`; punctuation becomes a space; extra spaces collapse.
- `Pvt` → `private`, `Ltd` → `limited`, so `Everline Foods Pvt Ltd` equals `Everline Foods Private Limited`.
- `(India)` and `India` produce the same tokens, so `Tarangini Chemicals (India) Private Limited` equals `Tarangini Chemicals India Private Limited`.
- The **core** removes a trailing `private limited` or `limited`, then one trailing `india`. Examples: `Manthan Logistics India Private Limited` → `manthan logistics`; `Everline Foods Pvt Ltd` → `everline foods`.
- Company numbers are uppercased with every non-alphanumeric character removed.

### CIN search

Any trimmed query whose compacted form (letters/numbers only) contains a digit is a CIN query. It never returns name matches and never fuzzy-matches digits.

- Exact: `U16488-TG-1997-PTC-100685`, `u16488 tg 1997 ptc 100685` → `U16488TG1997PTC100685`.
- Prefix: `U16488` → 1 record.
- Partial substring: `100685` → 1 record; `PTC100` → 7; `TG1997` → 4; `1997` → 23.
- A single digit such as `7` returns guidance (`cin-too-short`) instead of hundreds of records.
- Compacted queries shorter than two characters are never sent to Fuse, and `10068S` (letter S instead of 5) returns zero results rather than a fuzzy guess.

### Name ranking ladder

Higher tiers always outrank lower tiers. Exact matches always beat fuzzy matches.

| Tier | `matchType` | Meaning |
|---:|---|---|
| 1000 | `current-exact` | Canonical query equals the full current name |
| 940 | `previous-exact` | Canonical query equals a previous name |
| 900 | `current-core-exact` | Core query equals the current core name |
| 860 | `previous-core-exact` | Core query equals a previous core name |
| 820 | `current-prefix` | Current canonical name starts with the canonical query |
| 780 | `previous-prefix` | Previous canonical name starts with the canonical query |
| 740 | `current-tokens` | Every query word appears as a whole word in the current name |
| 700 | `previous-tokens` | Every query word appears as a whole word in a previous name |
| 0–620 | `current-fuzzy` / `previous-fuzzy` | Fuzzy fallback (see below); current names get a +20 tier bonus |
| 0 | `directory` | Empty/punctuation-only browsing |

Within each strength, a current-name match ranks above a previous-name-only match. Because the brief's order puts exact previous names above core current names, an exact previous-name hit can outrank a partial current-name hit; likewise, an exact core hit outranks token or fuzzy hits. A single record only keeps its strongest match type.

Tie-breakers, applied only after tier and score, in order:

1. Status: Active → Amalgamated → Under Liquidation → Strike Off
2. Most recently incorporated first
3. Current name A–Z
4. Company number A–Z

For CIN substring matches, an earlier position in the company number wins before the status tie-breaker. Empty searches use a separate directory order: **Active first, then all remaining records, each group alphabetical by current name**, with company number breaking name ties.

### Fuzzy fallback (`src/lib/ranking.js`, `src/lib/search.js`)

Fuse.js runs **only when there are no direct matches**. Its index is built once inside `createSearchEngine` over the canonical current and previous names (current weight 0.65, previous 0.35, threshold 0.4, `ignoreLocation: true`). Fuse supplies candidates only; every candidate is then re-scored by the engine:

- Query words are compared with every word in the candidate name using Damerau–Levenshtein similarity (insert, delete, substitute, or swap adjacent letters = one edit).
- Every content word must pass the similarity gate: 0.68 normally, 0.80 for words of four letters or fewer.
- At least one query word must match a **core** word, so a fuzzy hit on `private` or `limited` cannot count as a match on its own.
- Legal wrapper words (`private`, `limited`, `india`) and trailing one-letter legal typos (`ltdd`, `privat`, `limitd`) are ignored when real name words exist, so a suffix mistake neither hides nor dilutes a good match.
- Coverage is the average similarity of the matched content words; the tier is `round(coverage × 600)` plus 20 for a current-name match. Fuse's own score contributes less than 9 points and only orders candidates inside the same tier.

This gate is what stops common sector words from producing weak matches. `xyzzy Foods` returns 0 results, `Everlyne Foods` returns only the one record whose previous name is `Everline Foods Pvt Ltd`, and `Bluepeak Foodz` returns only the three Bluepeak Foods records — not all 49 Foods companies.

### Combined filters

`state` and `status` are optional and combine with AND logic. `'all'`, empty strings, `null`, and other non-string values leave that filter inactive; values are trimmed. Filters apply to directory, name, fuzzy, and CIN results alike, and never reorder the remaining results. A filtered response is always the exact subset of the unfiltered response.

### Highlighting

`src/lib/highlight.js` turns matched token positions (or a CIN substring span) into `[start, end)` ranges against the **original** CSV text. `HighlightedText` wraps those slices in `<mark>` elements without `dangerouslySetInnerHTML` and without losing parentheses, `Pvt Ltd`, or other original formatting. For example, `Tarangini Chemicals (India) Private Limited` highlights `India` inside the parentheses; `Everline Foods Pvt Ltd` highlights the whole previous name for an exact previous-name query.

## Accessibility and responsive behaviour

- **Landmarks and navigation:** skip link to `#results`, banner `header`, search `form[role="search"]`, `main#results`, and `footer`.
- **Labels and announcements:** every input/select has a visible label (plus screen-reader hint text for the search field); the result summary uses a live region so counts and guidance changes are announced.
- **Keyboard and focus:** all actions are native buttons/links/selects with visible `:focus-visible` outlines. The drawer traps Tab/Shift+Tab, moves focus to its close button on open, and returns focus to the card’s **View details** trigger on close. When **Show more** reveals the final page and the button disappears, focus moves to the end-of-results note instead of being lost.
- **Drawer semantics:** `role="dialog"`, `aria-modal="true"`, labelled title, described instructions, overlay `aria-hidden`, Escape and overlay-click close, and body scroll lock.
- **Responsive layout:** checked at 320×568, 360×640, 375×667, 768×1024, 1024×768, 1280×800, and 1440×900. Cards stay single-column below `lg` (1024px) so fact labels are never cramped; the full 400×400 orb appears from `lg` upward and the compact orb replaces it below. No horizontal page overflow at any tested width.
- **Reduced motion:** `prefers-reduced-motion: reduce` removes orb, drawer, skeleton, transition, and smooth-scroll animation at CSS level and leaves the orb in a composed static pose. This is verified in CSS; the available browser tooling has no media emulation for a live forced-preference run.
- **Contrast:** text, status pills, badges, and controls use tested navy/forest/cream combinations; Lighthouse accessibility scored 1.00 on the production build.

## Tests and verification

`npm test` runs Vitest against the real `public/companies.csv` and focused fixtures.

- **`tests/csv.test.js` (17 tests):** 600 records, 600 unique CINs, zero warnings, state/status counts, previous-name counts, formatting inputs, fatal and row-level validation errors, BOM/CRLF handling.
- **`tests/format.test.js` (6 tests):** Indian rupee grouping, UTC-safe date formatting, Indian number grouping, safe fallbacks.
- **`tests/normalize.test.js` (19 tests):** name/CIN normalization and core-name profiles.
- **`tests/highlight.test.js` (8 tests):** original-text highlight ranges for names, previous names, and CINs.
- **`tests/ranking.test.js` (19 tests):** tier ordering, fuzzy gating, tie-breakers, and directory ordering.
- **`tests/search.test.js` (102 tests):** real-record regressions for exact, previous-name, CIN, fuzzy, duplicate-like, guidance, and combined-filter cases.
- **`tests/ui-helpers.test.js` (22 tests):** match labels, 12-card pagination bounds, clipboard helper behavior.
- **`tests/ui.test.jsx` (19 tests):** server-rendered component checks over the real dataset — hero/search/loading, example chips, directory cards, previous-name and CIN highlighting, Show more (12 → 24 → 600), active filters and clear actions, typo results, no-results and guidance variants, overly long queries, drawer fields/semantics, and the error panel with retry.

Latest local verification:

- `npm test` — **8 files, 212 tests passed**.
- `npm run lint` — **clean** (oxlint).
- `npm run build` — **succeeds**; production output is roughly 328 kB JavaScript (104 kB gzip) and 62.6 kB CSS (14.5 kB gzip), plus self-hosted font files and static assets.
- Production-preview Lighthouse — **Accessibility 1.00, Best Practices 1.00, SEO 1.00**, no failures.
- Browser smoke — exact-name results, typo example chip, previous-name match, CIN match, filters/chips/clear actions, Show more through the end, no-results, guidance, error/retry, drawer open/focus trap/Escape/overlay, copy-CIN via real keyboard Enter, focus restoration, and zero console errors.

The UI component tests use `renderToStaticMarkup` (the project intentionally did not add jsdom/testing-library). Interactive focus-trap, Escape/overlay, copy, and live filter behavior were validated in the browser against the real page.

## Design and technical decisions (interview-friendly)

- **Why parse the CSV in the browser?** The dataset is about 60 KB. Fetching it once and searching in memory is simpler, faster, and cheaper than running a server. Vercel only needs to serve static files.
- **Why a pure parser and pure engine?** Keeping CSV validation and ranking out of React means they can be tested directly and reasoned about without rendering a page.
- **Why not rebuild the search UI logic in Phase 3?** The Phase 2 engine was already approved and covered by 171 tests. The interface only translates its response into labels, marks, counts, and panels.
- **Why 12-card paging?** Rendering all 600 cards at once would create thousands of DOM nodes. Paging keeps initial work and the DOM small while **Show more** keeps every record reachable and resets cleanly on every query/filter change.
- **Why Tailwind v4 tokens?** Theme values such as navy, forest, cream, and the display/body fonts live in one `@theme` block. Components use semantic utility names instead of scattering hex codes.
- **Why self-hosted fonts and no new libraries?** The app makes no third-party font requests and adds no animation or UI dependencies; the orb is CSS, and the controls are native HTML elements.
- **Why no routing or state library?** There is one page and a small amount of UI state. React's built-in hooks are enough, and fewer dependencies are easier to explain and maintain.
- **Why is the drawer not a portal?** Rendering it at the app root keeps focus management and trigger restoration explicit, with no portal/ref timing edge cases. `activeDrawer` stores both the result and the trigger element in state.

## Scope notes

- FileSure is frontend-only and searchable entirely from the bundled fictional CSV. It shows **only** the seven supplied fields; it never invents directors, addresses, or history. Missing previous names read “No previous name on record”.
- Search, filter, and drawer state live in memory. Reloading returns to the empty-query directory; there are no deep links per search or company.
- `organize-log.csv` and `analyze-csv.js` are unrelated local files listed in `.gitignore`; they are not imported, tested, or copied into `dist`, and must never be committed or deployed with FileSure.

## Roadmap

1. **Phase 1 — Data foundation (complete):** scaffold, Tailwind setup, data layer, formatting, loading/error shell, tests.
2. **Phase 2 — Search engine (complete):** normalization, CIN search, exact current/previous-name priority, fuzzy fallback with custom reranking, filters, and regression tests.
3. **Phase 3 — Premium UI (complete, approved):** hero and CSS-only orb, search panel, filters, Active-first directory with Show more, highlighted cards, states and guidance, accessible details drawer, copy CIN, responsive/accessibility pass, UI tests, browser validation, and screenshots.
4. **Release (in progress):** commit Phase 3, publish the public GitHub repository, deploy to Vercel, and verify the live production site.
