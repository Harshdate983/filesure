# FileSure

FileSure is a frontend-only company register for **600 fictional Indian companies**. It is built with React, Vite, Tailwind CSS, PapaParse, Fuse.js, Lucide React, and Vitest.

> **Current status: Phase 2 — Search engine.** The data foundation (Phase 1) and the complete, independently tested search engine (Phase 2) are in place. The search engine is a plain JavaScript module; it is **not wired into the React UI yet**. The page still shows the Phase 1 readiness preview. The search bar, filters, final 3D hero, result cards, and details drawer are planned for Phases 3 and 4.

## What works so far

**Data foundation (Phase 1)**

- Fetches `public/companies.csv` as a static file — no backend, database, or API keys.
- Parses and validates all seven columns with PapaParse and plain JavaScript.
- Loads **600 valid records** with **0 rejected rows** and exposes the real counts (10 states, 4 statuses, 90 previous names).
- Formats paid-up capital in Indian rupee grouping (for example `₹4,29,00,000`) and dates without timezone shifts.
- Shows a responsive **loading**, **error with retry**, and **verified** register status.
- Previews the first three real records exactly as read from the CSV.
- Respects `prefers-reduced-motion` and uses labelled, keyboard-accessible controls.
- Self-hosts the Fraunces and Manrope variable fonts, so the app makes no third-party font requests.

**Search engine (Phase 2)**

- Normalizes current and previous names, ignoring case, punctuation, and extra spaces; treats `Pvt Ltd` and `Private Limited` as equal and `(India)` as `India`.
- Searches CINs by exact, prefix, and partial substring match while ignoring spaces, hyphens, and punctuation. Digits are never fuzzy-matched.
- Ranks results by a clear relevance ladder: exact current name, exact previous name, exact core current name, exact core previous name, current prefix, previous prefix, whole-word token matches, then fuzzy fallback.
- Uses Fuse.js only to retrieve fuzzy candidates, then reranks them with its own per-word similarity check so common words such as Foods, Trading, or Chemicals cannot produce weak matches on their own.
- Applies state and status filters with AND logic; status and incorporation date are used only as tie-breakers after relevance.
- Returns structured results with the full company record, match type, matched field, relevance tier/score, and highlight ranges measured against the original display text.

The search bar and filters are **not** connected to the page yet. The UI still shows the Phase 1 preview; no fake controls or placeholder companies are shown.

## Quick start

Requires Node.js `^20.19.0` or `>=22.12.0` (Vite 8). Phase 1 was developed and tested on Node 24.

```bash
npm install
npm run dev       # local development server
npm test          # run the automated tests once
npm run lint      # static checks with oxlint
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## How the data flows

```text
public/companies.csv
        │  fetch() in src/hooks/useCompanies.js
        ▼
parseCompanies(rawCsvText)            src/lib/csv.js
        │  header check → row validation → clean objects
        ▼
{ companies, warnings, totalRows }
        │
        ├─ loading / error-with-retry / success state
        ├─ formatting helpers            src/lib/format.js
        │       │
        │       ▼
        │  Phase 1 shell + three-record preview
        │
        └─ createSearchEngine(companies)  src/lib/search.js   (Phase 2, not in UI yet)
                │  normalizes once + builds the Fuse index once
                ▼
        engine.search(query, { state, status })
                │
                ▼
        { query, normalizedQuery, mode, total, results, notice }
                │
                ▼
        Phase 3 UI (search bar, filters, cards, highlighting)
```

### Files and responsibilities

```text
filesure/
├── public/
│   ├── companies.csv                  # unmodified source data (600 records)
│   └── favicon.svg
├── src/
│   ├── main.jsx                       # fonts, global CSS, React root
│   ├── App.jsx                        # Phase 1 page shell
│   ├── styles/
│   │   └── index.css                  # Tailwind import, theme tokens, hero styling
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Brand.jsx
│   │   │   └── SiteHeader.jsx
│   │   ├── foundation/
│   │   │   ├── DataReadiness.jsx      # loading / error / success panel
│   │   │   └── RecordPreview.jsx      # three real formatted records
│   │   └── ui/
│   │       └── StatusBadge.jsx
│   ├── hooks/
│   │   └── useCompanies.js            # fetch, parse, expose state, retry
│   └── lib/
│       ├── constants.js               # expected columns, statuses, CIN pattern
│       ├── csv.js                     # pure parser + validation
│       ├── format.js                  # pure INR / date / number formatters
│       ├── normalize.js               # name/CIN normalization + search profiles
│       ├── highlight.js               # match ranges for original display text
│       ├── ranking.js                 # tiers, fuzzy word scoring, tie-breakers
│       └── search.js                  # createSearchEngine + search routing
├── tests/
│   ├── csv.test.js
│   ├── format.test.js
│   ├── normalize.test.js
│   ├── highlight.test.js
│   ├── ranking.test.js
│   └── search.test.js                 # regressions against the real 600 records
├── index.html
├── package.json
├── vite.config.js                     # React + Tailwind plugins, Vitest config
└── .oxlintrc.json
```

The `src/lib/` modules never import React. They are plain functions, which makes them easy to test and easy to explain: the UI asks the data layer for clean records, and the data layer either returns them, reports rejected rows, or throws a clear import error. The search engine follows the same rule: it accepts clean company objects and returns plain result objects, with no hooks or components involved.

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

Within each strength, a current-name match ranks above a previous-name-only match. Because the brief's order puts exact previous names above core current names, an exact previous-name hit can outrank a partial current-name hit; likewise, an exact core/hit outranks token or fuzzy hits. A single record only keeps its strongest match type.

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

`src/lib/highlight.js` turns matched token positions (or a CIN substring span) into `[start, end)` ranges against the **original** CSV text. The UI can wrap those slices in `<mark>` elements without `dangerouslySetInnerHTML` and without losing parentheses, `Pvt Ltd`, or other original formatting. For example, `Tarangini Chemicals (India) Private Limited` highlights `India` inside the parentheses; `Everline Foods Pvt Ltd` highlights the whole previous name for an exact previous-name query.

## Tests

`npm test` runs Vitest against the real `public/companies.csv` and focused fixtures.

- **`tests/csv.test.js`**
  - Loads 600 records, 600 unique CINs, and zero warnings.
  - Verifies exact state and status counts, 510 missing previous names, 90 present previous names, and capital/date parsing.
  - Verifies real sample records and null conversion for blank `old_name`.
  - Verifies fatal errors for empty files, missing/unexpected columns, header-only files, and malformed quotes.
  - Verifies BOM and CRLF handling.
  - Verifies row-level rejection for bad CINs, impossible dates, invalid capital, unknown status, missing fields, extra/missing commas, and duplicate CINs.
- **`tests/format.test.js`**
  - Verifies Indian rupee grouping, UTC-safe date formatting, Indian number grouping, and safe fallback output.

## Design and technical decisions (interview-friendly)

- **Why parse the CSV in the browser?** The dataset is about 60 KB. Fetching it once and searching in memory is simpler, faster, and cheaper than running a server. Vercel only needs to serve static files.
- **Why a pure parser?** Keeping CSV validation out of React means it can be tested directly, reused later, and reasoned about without rendering a page.
- **Why split structural errors from row errors?** An unclosed quote makes the whole file unreliable, so loading stops. One bad row should not hide 599 good companies, so that row is skipped and reported.
- **Why not fuzzy-search yet?** Fuzzy ranking is subtle and easy to get wrong. Phase 2 will build it as its own tested module using the difficult real cases agreed earlier; Phase 1 deliberately stops at clean, trusted records.
- **Why Tailwind v4 tokens?** Theme values such as navy, forest, cream, and the display/body fonts live in one `@theme` block. Components use semantic utility names instead of scattering hex codes.
- **Why self-hosted fonts?** The app does not depend on an external font CDN at runtime, which avoids a third-party request and layout surprises.
- **Why no routing or state library?** There is one page and a small amount of state. React's built-in hooks are enough, and fewer dependencies are easier to explain and maintain.

## Excluded local files

The project workspace originally contained two unrelated files:

- `organize-log.csv` — an unrelated personal file-organizing log.
- `analyze-csv.js` — an ad-hoc analysis script with an incorrect CIN pattern.

Both are listed in `.gitignore`, are not imported anywhere, and are not copied into `dist`. They must never be committed or deployed with FileSure.

## Roadmap

1. **Phase 1 — Data foundation (complete):** scaffold, Tailwind setup, data layer, formatting, loading/error shell, tests.
2. **Phase 2 — Search engine:** normalization, CIN search, exact current/previous-name priority, fuzzy fallback with custom reranking, filters, and regression tests for the agreed difficult cases.
3. **Phase 3 — Directory interface:** prominent search bar, filters, 12-card initial results with **Show more**, empty/no-results states, and the CSS-only 3D hero.
4. **Phase 4 — Details and polish:** accessible details drawer, highlighting, copy-CIN action, microinteractions, and final responsive/accessibility pass.
5. **Phase 5 — Release:** full QA, README updates, GitHub repository, and Vercel deployment.
