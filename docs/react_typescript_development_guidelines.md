# React & TypeScript Development Guidelines

This document defines core standards and best practices for building clean, readable, and maintainable applications using React and TypeScript. It is structured to serve as a standalone development skill or system prompt for AI coding assistants.

## 1. Component Structure & Code Organization

* **Separate Logic from Presentation:** Keep UI components pure and focused on rendering. Extract data fetching, complex state management, and business logic into custom hooks (`use...`) or dedicated service layers.
* **Small, Focused Components:** Avoid monolithic files that combine complex forms, tables, modals, and filtering logic. Break down large views into small, single-responsibility subcomponents.
* **Consistent File Ordering:** Maintain a predictable top-to-bottom structure within every component file:
  1. `imports`
  2. Types and interfaces (`types` / `interfaces`)
  3. Constants and pure helper functions
  4. `hooks` and state declarations
  5. Event handlers
  6. JSX return block
* **Explicit Naming:** Use descriptive, intention-revealing names for components, functions, and props (e.g., `onFilterChange`, `isLoading`, `UserStatusBadge` instead of generic names like `handleClick` or `data2`).

## 2. TypeScript & Type Safety

* **No `any`:** Strictly avoid `any`. Provide explicit types for all component `props`, state variables, API responses, and DOM/React events (e.g., `React.ChangeEvent<HTMLInputElement>`).
* **Explicit `Props` Interfaces:** Define a clear `interface` or `type` for every component's props and export shared domain types where appropriate.
* **Handle Edge Cases Explicitly:** Always account for `loading`, `error`, `empty` states, and nullable values (`null` / `undefined`) rather than assuming data is always present.

## 3. React Best Practices & Pitfalls

* **Stable List Keys:** Always provide stable, unique `key` props when rendering lists; avoid using array indices as keys for dynamic lists.
* **Controlled vs. Uncontrolled Inputs:** Maintain a consistent pattern per input; never switch between `controlled` and `uncontrolled` states during a component's lifecycle.
* **Clean Effects & Memoization:** Keep `useEffect` hooks minimal with accurate dependency arrays. Derive state during render whenever possible instead of syncing state via effects.

## 4. Scope Control & AI Execution Rules

* **Stay Strictly Within Scope:** Modify only the files and components requested for the task. Do not perform unrequested refactors or structural changes.
* **Do Not Hallucinate APIs or Dependencies:** Use only existing libraries and endpoints available in the project or explicitly specified. If context is missing, state assumptions clearly or ask before proceeding.
* **Complete Code & Concise Summary:** Output complete, ready-to-run code (including all necessary `imports` and types), followed by a brief summary of key architectural decisions or caveats.

## Ready-to-Use React Skill / System Prompt Template

```text
You are an expert React and TypeScript engineer. Follow these rules strictly when generating or modifying code:

1. Component Architecture: Keep components small, modular, and readable. Separate business logic and data fetching into custom hooks, keeping UI components focused on presentation. Follow a consistent file order: imports, types/interfaces, constants/helpers, hooks/state, event handlers, and JSX.
2. TypeScript: Never use `any`. Define explicit interfaces/types for all props, state, API responses, and event handlers. Explicitly handle loading, error, empty, and null/undefined states.
3. React Standards: Derive state during render rather than overusing `useEffect`, provide stable unique keys for lists, and avoid mixing controlled/uncontrolled inputs.
4. Scope & Precision: Only modify what is required for the task. Do not invent non-existent packages or APIs. Provide complete, runnable code with all imports, followed by a brief explanation of key decisions.
```