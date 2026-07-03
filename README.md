# FinBowl — Disbursement (Task 1)

Pixel-accurate, responsive React build of the **FinBowl** screens from the Figma
frame `node-id=16090-15791`. Built with **React 18 (function components + hooks)**
and **Vite**, styled with **CSS Modules** and CSS custom-property design tokens.
No UI library — every component (table, tabs, badges, inputs, pagination) is hand-built.

## What's included

The linked Figma frame is the **Disbursement** screen. The same file also contains
an **"Add Loan" flow**, so the app implements all three screens as one navigable product:

| Screen | How to reach it |
| --- | --- |
| **Disbursement** — summary tiles + sortable/filterable data table with pagination | Default screen / sidebar → *Disbursement* |
| **Add New Loan** — sectioned form with a repeatable Broker block | Click **Add Disbursement** (top-right) |
| **Loan Detail** — summary card, tab-rail, section cards, document cards | Click any **Loan ID** in the table, or sidebar → *Loans* |

## Real-world states (loading / error / empty)

The design only shows the "happy path", so data is loaded through a small data
layer (`src/data/disbursements.js`) via the `useDisbursements` hook, which models the
four states a screen like this actually has. Each can be forced with a query param:

| URL | State |
| --- | --- |
| `/` | Loading skeleton → data |
| `/?state=error` | Error card with **Try again** (re-runs the request) |
| `/?state=empty` | Empty state |

The toolbar search also drives a *filtered-empty* state ("No matching disbursements").

## Responsive

Built to hold up from 1728px down to ~400px:
- Stat cards reflow 6 → 3 → 2 columns.
- The wide table scrolls horizontally inside its card (sticky action column).
- Below 900px the sidebar becomes a slide-in drawer with a hamburger + scrim.
- The Loan Detail tab-rail turns into a horizontal scroller; form/detail grids collapse to one column.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

**Deploy:** any static host. Vercel/Netlify — build command `npm run build`,
output directory `dist`.

## Project structure

```
src/
  App.jsx                     # layout shell + view navigation + ?state= switch
  hooks/useDisbursements.js   # loading/error/empty/ready + refresh (AbortController)
  data/                       # dataset + loan detail data
  utils/format.js             # Indian-locale amount / rupee / percent formatting
  components/
    icons.jsx                 # inline SVG icon set (no icon dependency)
    layout/                   # Sidebar, Topbar
    ui/                       # Avatar, StatusBadge, Field inputs  (shared atoms)
    disbursement/             # PageHeader, StatCards, Table, Toolbar, Pagination, states/
    loan/                     # AddLoanForm, LoanDetail (+ data)
```

## Notes on design decisions

- **Tokens over magic numbers.** Colours, spacing, radii and shadows live as CSS
  variables in `src/styles/global.css`.
- **Column config drives the table.** `COLUMNS` in `DisbursementTable.jsx` is the
  single source of truth for both header and body, so they can't drift. Sorting,
  filtering and pagination are pure functions in `DisbursementPage.jsx`.
- **Consistent sidebar.** The Disbursement and Loan frames show slightly different RMS
  sub-items; the sidebar uses the union (adds *Loans* and *Bills*) so one nav works
  across all screens.
