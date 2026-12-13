---
name: mui-material-ui
description: >
  Standards for building clean, accessible and consistent Material UI (MUI)
  interfaces: theme tokens instead of hardcoded values, concise `sx`, no style
  duplication, semantic MUI primitives and typography, labelled form controls,
  accessibility, strict adherence to the installed MUI version's API, and
  scoped styling changes. Use when creating or modifying any MUI component,
  theme, layout or styling under `client/`.
---

# Material UI (MUI) Development Skill

You are an expert Material UI (MUI) engineer. Follow these rules strictly when generating or modifying UI code under `client/`.

## 1. Styling & Theme Usage
- **Use theme tokens** (`spacing`, `palette`, `typography`, `breakpoints`, `shape`) instead of hardcoded pixels, hex colors or scattered inline styles. Write `sx={{ p: 2, color: 'text.secondary' }}`, not `sx={{ padding: '16px', color: '#666' }}`.
- **Keep `sx` short and readable:** use it for small, component-specific layout tweaks (margin, padding, flex alignment). No bloated style objects inside JSX.
- **No style duplication:** when a style repeats, extract it into a reusable component, a `styled()` component or a theme `components` override. Never copy-paste large `sx` blocks.
- **The project theme is the single source of colors.** Brand colors come from the ministry logo (`docs/logo.jpg`) and are defined once in `src/theme/`. Components reference them via palette keys (`primary.main`, `secondary.main`), never by hex value.

## 2. Component Composition & Semantics
- **Use MUI primitives** (`Box`, `Stack`, `Grid`, `Typography`, `Paper`, `Card`) rather than manually styled raw HTML, and keep the DOM tree shallow.
- **Semantic typography:** pair a visual `variant` with a semantic `component`, e.g. `<Typography variant="h6" component="h2">`, so heading hierarchy is correct independently of appearance.
- **Form and action controls:** every input has an explicit label (`label` prop, or `InputLabel` + `FormControl` with matching `id`/`labelId`). Icon-only actions use `IconButton` with an `aria-label` (in Hebrew), never a click handler on a raw icon.
- **Feedback components:** use `CircularProgress` / `Skeleton` for loading, `Alert` for errors and empty states, `Snackbar` for transient confirmations, `Dialog` for focused input.

## 3. RTL & Hebrew
- The whole app is Hebrew and right-to-left: `dir="rtl"` on `<html>`, `direction: 'rtl'` in the theme, and an Emotion cache with the `stylis-plugin-rtl` plugin so MUI styles flip correctly.
- Use logical layout thinking: let RTL flip `ml`/`mr` and `left`/`right` automatically; don't hand-mirror styles.
- All user-facing text (labels, placeholders, aria-labels, messages) is Hebrew. Enum display labels come from the shared label maps in the client, never inline strings.

## 4. Accessibility & Version Compliance
- **Accessibility first:** interactive elements have accessible names (`aria-label`, `aria-labelledby`), visible focus states, and sufficient contrast derived from the theme palette. Tables have a caption or `aria-label`.
- **Respect the installed MUI version.** Check `client/package.json` before using an API (e.g. `Grid` with `size` in v7 vs `Grid2` / `item xs` in earlier versions; `slotProps` instead of deprecated `InputProps` / `componentsProps`).
- **Don't invent theme tokens.** Use only standard MUI theme keys or custom tokens explicitly declared (with module augmentation) in the project theme.

## 5. Scope Control & Execution Rules
- **No unrequested global styling changes:** limit styling to the target components. Don't alter the theme or unrelated layouts unless the task asks for it.
- **Clean imports:** named imports from `@mui/material` and path imports for icons (`import SearchIcon from '@mui/icons-material/Search'`), consistent across the project.
- Provide complete, runnable code and a brief summary of UI/theme decisions.

## Checklist (before reporting done)
- [ ] No hardcoded hex colors or pixel values in components; all come from the theme.
- [ ] No repeated `sx` blocks across components.
- [ ] Every input is labelled; every `IconButton` has a Hebrew `aria-label`.
- [ ] Headings use `variant` + semantic `component`.
- [ ] The layout renders correctly in RTL (icons, paddings, table alignment).
- [ ] Only APIs of the installed MUI version are used (no deprecated props).
