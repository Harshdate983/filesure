# FileSure

FileSure is a frontend-only company register for **600 fictional Indian companies**. It is built with React, Vite, Tailwind CSS, PapaParse, Fuse.js, Lucide React, and Vitest.

> **Current status: Phase 1 — Data foundation.** The project scaffold, design tokens, CSV loading/validation layer, formatting helpers, loading/error shell, and parser tests are complete. Search, filtering, the final 3D hero, result cards, and the details drawer are intentionally planned for later phases.

## What works in Phase 1

- Fetches `public/companies.csv` as a static file — no backend, database, or API keys.
- Parses and validates all seven columns with PapaParse and plain JavaScript.
- Loads **600 valid records** with **0 rejected rows** and exposes the real counts (10 states, 4 statuses, 90 previous names).
- Formats paid-up capital in Indian rupee grouping (for example `₹4,29,00,000`) and dates without timezone shifts.
- Shows a responsive **loading**, **error with retry**, and **verified** register status.
- Previews the first three real records exactly as read from the CSV.
- Respects `prefers-reduced-motion` and uses labelled, keyboard-accessible controls.
- Self-hosts the Fraunces and Manrope variable fonts, so the app makes no third-party font requests.

A search bar is **not** included yet. Phase 1 does not show fake controls or placeholder companies.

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
        └─ formatting helpers            src/lib/format.js
                │
                ▼
        Phase 1 shell + three-record preview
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
│       └── format.js                  # pure INR / date / number formatters
├── tests/
│   ├── csv.test.js
│   └── format.test.js
├── index.html
├── package.json
├── vite.config.js                     # React + Tailwind plugins, Vitest config
└── .oxlintrc.json
```

The `src/lib/` modules never import React. They are plain functions, which makes them easy to test and easy to explain: the UI asks the data layer for clean records, and the data layer either returns them, reports rejected rows, or throws a clear import error.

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
