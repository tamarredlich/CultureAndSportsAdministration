---
name: implement-client
description: >
  Implements the Grants Management React + TypeScript + MUI client (Hebrew RTL
  SPA) from the PRD in docs/, against the server's API contract, phase by phase.
  Run as /implement-client [phase], where phase is one of: scaffold, foundation,
  features, tests, verify, all (default).
argument-hint: "[scaffold | foundation | features | tests | verify | all]"
disable-model-invocation: true
---

# Implement the Grants Management Client

Build the frontend described in `docs/product_requirements_document_prd.md`.

**Requested phase:** `$ARGUMENTS` (empty means `all`: run every phase below in order).

## Before you start
1. Read `docs/product_requirements_document_prd.md` in full. It is the source of truth for features (§3.1–3.4, §4 Frontend).
2. Load and follow the `react-typescript` and `mui-material-ui` skills. Every phase must satisfy their rules and checklists.
3. Use `.claude/skills/implement-server/api-contract.md` as the exact HTTP contract. Do not call endpoints or send shapes that are not in it.
4. Look at the design references in `docs/`: `logo.jpg` (brand colors and header logo) and `Gemini_Generated_Image_*.jpeg` (layout mockup). If an image cannot be viewed, say so and follow the layout described below.
5. Inspect `client/` first. If a phase's output already exists, continue from what is there instead of recreating it.
6. **Plan and approve each phase:** before writing any code for a phase, follow the plan → approve flow of the `implement-code` skill (`.claude/skills/implement-code/SKILL.md`, steps 2–5). Present that phase's task list, stop until the user approves, then implement and verify it. Ask for approval again before starting the next phase.

## Fixed decisions
- **Stack:** Vite + React + TypeScript (`strict: true`), MUI (`@mui/material`, `@mui/icons-material`, Emotion). Use the versions npm installs; then follow that version's API.
- **RTL:** `<html lang="he" dir="rtl">`, theme `direction: 'rtl'`, Emotion `CacheProvider` with `stylis-plugin-rtl` + `stylis`. Font: `@fontsource/rubik` (Hebrew support).
- **Brand palette** (from `docs/logo.jpg`), defined once in `src/theme/`: primary blue `#4C6CAD`, secondary green `#006937`, plus accent colors red `#E84E5A`, orange `#F5963F`, cyan `#3BAACB`, purple `#573F93` for status chips. Components use palette keys only.
- **State & HTTP:** Redux Toolkit for client state (one `searchSlice`) and RTK Query for every server call (one `createApi` with `fetchBaseQuery`, cache tags for saved queries). No axios, no hand-written fetch layer. Base URL from `import.meta.env.VITE_API_BASE_URL`, default `http://localhost:5080/api`. Error responses are parsed as `ProblemDetails` and surfaced as a Hebrew message.
- **Enums:** English string-literal unions in code (same values as the API). Hebrew labels live only in `src/constants/labels.ts`, one `Record<Enum, string>` per enum, plus the `SUPPORT_YEARS` list (2023–2025).
- **No other state/data libraries** (no React Query, axios, router): one page; components reach the store only through the feature hooks in `src/hooks/`.
- **No backend changes:** never modify `server/` or the API contract from a client task without asking the user first.
- **Code quality is the main evaluation criterion:** small, focused files; intention-revealing names; no dead code, no Vite template leftovers (counter, logos, `App.css`, `index.css` boilerplate), comments only where they explain *why*.
- **Windows path note:** if `npm run <script>` fails because of the folder path, call the tools directly (`node node_modules/vite/bin/vite.js`) as described in `CLAUDE.md`.

## Target layout
```
client/
├── index.html
├── .env.example                 # VITE_API_BASE_URL
├── package.json · tsconfig*.json · vite.config.ts · eslint.config.js
└── src/
    ├── main.tsx                 # providers: RTL cache, ThemeProvider, CssBaseline
    ├── App.tsx                  # page shell: header + GrantsSearchPage
    ├── types/grants.ts          # enums, GrantSearchFilters, GrantRequest, SavedQuery, NaturalLanguageSearchResponse
    ├── constants/labels.ts      # Hebrew labels + SUPPORT_YEARS
    ├── api/
    │   ├── grantsApi.ts         # RTK Query createApi: grant search, NL search, saved queries
    │   └── apiError.ts          # ProblemDetails / fetch error → Hebrew message
    ├── store/
    │   ├── store.ts             # configureStore + RTK Query middleware
    │   ├── hooks.ts             # typed useAppDispatch / useAppSelector
    │   └── searchSlice.ts       # draft/applied filters, parsed filters, active saved query
    ├── theme/
    │   ├── theme.ts
    │   └── RtlCacheProvider.tsx
    ├── hooks/
    │   ├── useGrantSearch.ts    # slice selectors/actions + search queries
    │   └── useSavedQueries.ts   # saved-query queries/mutations
    ├── components/              # one folder per component: <Name>.tsx, <Name>.test.tsx
    │   ├── AppHeader/
    │   ├── SectionCard/         # shared outlined card with an optional heading
    │   ├── FreeTextSearch/      # + ParsedFiltersChips.tsx (private)
    │   ├── FilterPanel/         # 4 selects + search / reset; + FilterSelect.tsx (private, "הכל" option)
    │   ├── GrantResultsTable/   # + StatusChip.tsx (private)
    │   ├── SavedQueriesPanel/
    │   └── SaveQueryDialog/
    └── pages/
        └── GrantsSearchPage/    # GrantsSearchPage.tsx, GrantsSearchPage.test.tsx
```
Adjust names only if an existing file already covers the role. Folder rules (private files, direct file imports, no `index.ts`) are in the `react-typescript` skill.

## Phases

### 1. `scaffold`
- Create `client/` with the Vite `react-ts` template. Install `@reduxjs/toolkit`, `react-redux`, MUI, icons, Emotion, `stylis`, `stylis-plugin-rtl`, `@fontsource/rubik`.
- Remove all template leftovers. Set `index.html` to `lang="he" dir="rtl"`, Hebrew title, favicon from the logo if practical.
- Copy `docs/logo.jpg` to `client/src/assets/` for the header.
- Add `.env.example`. Make sure the dev server runs on port `5173` (the server's CORS origin).
- Build once (`tsc -b` + `vite build`) and fix any errors before continuing.

### 2. `foundation`
- `types/grants.ts` exactly per the API contract.
- `constants/labels.ts`: Hebrew labels matching PRD §3.1 (`עמותה`, `רשות מקומית`, `אגודה`, `מוסד תרבות` / `תרבות`, `ספורט`, `מוזיאונים`, `ספריות` / `הוגשה`, `בבדיקה`, `אושרה`, `נדחתה`) and `SUPPORT_YEARS`.
- `api/`: the RTK Query `grantsApi` (query-string building that omits empty filters, `SavedQuery` cache tags) and the error-message helper.
- `store/`: `configureStore` with the API reducer and middleware, typed hooks, and `searchSlice`.
- `theme/`: brand palette, Rubik typography, `direction: 'rtl'`, and the few component overrides the UI needs; `RtlCacheProvider`.
- `main.tsx` wiring of providers and `CssBaseline`.

### 3. `features`
- **Hooks:** `useGrantSearch` (structured search, free-text search, reset, applying a saved query's filters; loads all requests on mount) and `useSavedQueries`, both thin wrappers over the slice and the RTK Query hooks.
- **Layout (responsive, RTL):** header with logo and title on top; on desktop a saved-queries side panel next to the main area, stacked on mobile. Main area: free-text search bar, filter panel, parsed-filter chips (shown after a free-text search, PRD §3.2), results table.
- **Results table (PRD §3.3):** request number, organization name, organization type, domain, status (colored `StatusChip`), year, requested amount formatted with `Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS' })`. Show a result count. Loading, empty and error states are explicit.
- **Saved queries (PRD §3.4):** "save current search" opens `SaveQueryDialog` (name required, max 100 chars, shows the 409 duplicate-name error inline); list newest first; one click applies the filters and runs the search; delete via `IconButton` with a Hebrew `aria-label`. Confirm success with a `Snackbar`.
- All presentational components receive data and callbacks via typed props; only the page uses the hooks.

### 4. `tests`
- Add Vitest + Testing Library (`@testing-library/react`, `@testing-library/user-event`, `jsdom`).
- Unit tests: query-string building omits empty filters; `httpClient` turns a `ProblemDetails` response into `ApiError`.
- Component tests: `FilterPanel` calls `onSearch` with the selected filters and `onReset` clears them; `GrantResultsTable` renders Hebrew labels and the empty state; `SaveQueryDialog` blocks an empty name.
- Reducer tests for `searchSlice`. Render connected components with a real test store and mock `fetch` with `vi.fn()` / `vi.stubGlobal`. Do not add MSW or other mocking libraries unless clearly needed.

### 5. `verify`
- `tsc -b`, lint and `vite build` with 0 errors and 0 warnings; `vitest run` all green.
- Start the server (`dotnet run --project server/src/GrantsManagement.Api`) and the Vite dev server, then exercise the flows end to end: structured search, reset, the PRD free-text example `הצג בקשות שאושרו לעמותות בספורט ב-2025`, save / apply / delete a saved query, duplicate name, and the error state with the server stopped. Use the `run` skill or a browser tool for screenshots if available. Stop only the processes you started.
- Go through the `react-typescript` and `mui-material-ui` checklists and report each item.

## Finish
Report briefly: what was built (tree of `client/src`), test and build results, anything skipped or deviating from this plan and why, and how to run it (`npm install`, then `npm run dev` in `client/`, with the server running on port 5080).
