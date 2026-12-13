---
name: react-typescript
description: >
  Standards for clean, readable and maintainable React + TypeScript code:
  component structure and file ordering, custom hooks for logic, strict typing
  (no `any`), explicit loading/error/empty states, stable keys, controlled
  inputs, minimal effects and strict scope control. Use when creating or
  modifying any component, hook, type, API module or page under `client/`.
---

# React & TypeScript Development Skill

You are an expert React and TypeScript engineer. Follow these rules strictly when generating or modifying code under `client/`.

## 1. Component Structure & Code Organization
- **Separate logic from presentation.** UI components stay pure and focused on rendering. Data fetching, non-trivial state and business logic live in custom hooks (`use...`) or in the API/service layer (`src/api/`).
- **Small, focused components.** Don't build monolithic files that combine forms, tables, dialogs and filtering logic. Split large views into small, single-responsibility subcomponents.
- **Consistent file order** in every component file:
  1. imports
  2. types / interfaces
  3. constants and pure helper functions
  4. hooks and state declarations
  5. event handlers
  6. JSX return block
- **Explicit naming.** Use intention-revealing names for components, functions and props (`onFilterChange`, `isLoading`, `StatusChip`), never generic ones (`handleClick`, `data2`, `Comp`).
- One component per file; the file name matches the exported component (`GrantResultsTable.tsx`).
- **One folder per component.** Every component (and page) lives in its own folder, named after the component, holding everything that belongs to it:
  ```
  src/components/GrantResultsTable/
  ├── GrantResultsTable.tsx        # the component
  └── GrantResultsTable.test.tsx   # its tests
  ```
  - Files used only by this component (a private subcomponent, local constants or helpers) go in the same folder; anything shared by several components moves to a shared location (`src/constants/`, `src/hooks/`, or its own component folder).
  - No `index.ts` / barrel files. Import the component file directly: `import { GrantResultsTable } from '../components/GrantResultsTable/GrantResultsTable'`.
  - Other folders import only the component named after the folder, never its private files.

## 2. TypeScript & Type Safety
- **No `any`.** Type every prop, state variable, API response and event (`React.ChangeEvent<HTMLInputElement>`, `SelectChangeEvent<Domain>`). Use `unknown` plus narrowing where a type is truly unknown (e.g. caught errors).
- **Explicit `Props` type** for every component (`interface FilterPanelProps { ... }`). Shared domain types live in `src/types/` and are imported, never redeclared.
- **API types mirror the contract** in `.claude/skills/implement-server/api-contract.md` exactly. Enum fields are string-literal unions of the English values (`'NonProfit' | 'LocalAuthority' | ...`).
- **Handle edge cases explicitly:** `loading`, `error` and `empty` states, and nullable values (`null` / `undefined`). Never assume data is present.

## 3. React Best Practices & Pitfalls
- **Stable list keys:** use a stable unique id (`grant.id`, `query.id`), never the array index for dynamic lists.
- **Controlled vs. uncontrolled:** pick one pattern per input and keep it. Controlled inputs never receive `undefined` as `value` (use `''` for "any").
- **Minimal effects:** derive values during render instead of syncing state through `useEffect`. Effects are for synchronizing with external systems (fetching) only, with accurate dependency arrays and cleanup (`AbortController`) where a request can be superseded.
- **Memoize only when it is justified** (expensive computation or a referential-equality dependency), not by default.

## 4. Scope Control & Execution Rules
- **Stay within scope.** Change only the files the task needs. No unrequested refactors or structural changes.
- **Don't invent APIs or dependencies.** Use only installed packages and the endpoints in the API contract. If context is missing, state the assumption or ask before proceeding.
- **Complete code + short summary.** Deliver runnable code with all imports and types, followed by a brief note on key decisions or caveats.
- Project rules from `CLAUDE.md` apply: no dead code, no commented-out code, no Vite template leftovers, comments only where they explain *why*.

## Checklist (before reporting done)
- [ ] No `any`; every component has a typed props interface.
- [ ] Every component is in its own folder together with its tests, with no `index.ts`, and is imported directly from its file.
- [ ] Fetching/state logic is in hooks or `src/api/`, not in presentational components.
- [ ] Loading, error and empty states are rendered for every async view.
- [ ] Lists use stable ids as keys.
- [ ] No effect that only copies props/state into other state.
- [ ] `tsc` (via `vite build` or `tsc -b`) and lint pass with no errors or warnings.
