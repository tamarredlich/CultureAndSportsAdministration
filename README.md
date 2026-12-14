# Grants System – Culture and Sports Administration

An internal system that lets ministry staff find and manage grant requests. It provides:

- **Structured search:** filter by applicant organization type, support domain, request status and support year, in any combination.
- **Free-text search:** a Hebrew sentence (for example *"הצג בקשות שאושרו לעמותות בספורט ב-2025"*, "show requests approved for non-profits in sports in 2025") is parsed into filters. The recognized filters are shown next to the results.
- **Saved queries:** save the current search under a name, run it with one click, and delete it.

Full documentation:
- Product requirements: `docs/product_requirements_document_prd.md`
- API contract between the client and the server: `.claude/skills/implement-server/api-contract.md`

---

## Prerequisites

| Tool | Version |
|---|---|
| [.NET SDK](https://dotnet.microsoft.com/download) | 10.0 or later |
| [Node.js](https://nodejs.org/) | 20.19 or later, or 22.12 or later (includes npm) |

No database installation is needed: SQLite is a local file that is created automatically.

---

## Installation and Running Locally

Run the server and the client **in two separate terminal windows**, from the project root folder.

### 1. Server (API)

```bash
dotnet run --project server/src/GrantsManagement.Api
```

- The server starts at **http://localhost:5080**. It is ready when the line `Now listening on: http://localhost:5080` appears.
- On the first run, the database `grants.db` is created (in `server/src/GrantsManagement.Api`) and seeded with about 60 sample grant requests for the years 2023–2025.
- Interactive API documentation (Swagger): **http://localhost:5080/swagger**

> To start with a clean database, stop the server, delete the `grants.db` file and run it again.

### 2. Client

```bash
cd client
npm install
npm run dev
```

- The UI starts at **http://localhost:5173**. This is also the only origin the server allows (CORS).
- By default the client calls the API at `http://localhost:5080/api`. To change the address, copy `client/.env.example` to `client/.env` and update `VITE_API_BASE_URL` there.

> **The server must be running before you open the UI.** Otherwise the message "לא ניתן להתחבר לשרת" ("Cannot connect to the server") is shown.

---

## Technologies

### Server – `server/`

- .NET 10 / ASP.NET Core Web API
- 3-layer architecture in separate projects (Api / Application / Infrastructure)
- Entity Framework Core + SQLite
- Built-in Dependency Injection
- Hebrew free-text parsing behind `IQueryParser`, selected in `appsettings.json`: rule-based `KeywordQueryParser` (default) or `ClaudeQueryParser` (Anthropic SDK) with fallback to the rule-based parser
- ProblemDetails + `IExceptionHandler`
- OpenAPI + Swagger UI
- xUnit

### Client – `client/`

- React 19 + TypeScript
- Vite
- Material UI (MUI) 9
- RTL: Emotion + `stylis-plugin-rtl`
- Redux Toolkit
- RTK Query
- Rubik font (`@fontsource/rubik`)
- Vitest + Testing Library
- oxlint

---

## Project Structure

```
├── server/
│   ├── GrantsManagement.slnx
│   ├── src/
│   │   ├── GrantsManagement.Api/             # Controllers, DTOs, error handling, Program.cs
│   │   ├── GrantsManagement.Application/     # Entities, enums, services, interfaces
│   │   └── GrantsManagement.Infrastructure/  # EF Core, repositories, seed data, free-text parsers
│   └── tests/GrantsManagement.Tests/
├── client/
│   └── src/
│       ├── api/          # RTK Query (grantsApi) and mapping errors to Hebrew messages
│       ├── store/        # Redux store and searchSlice
│       ├── hooks/        # useGrantSearch, useSavedQueries
│       ├── components/   # UI components
│       ├── pages/        # Search page
│       ├── theme/        # Theme in the logo colors, and RTL
│       ├── constants/    # Hebrew labels for the enum values
│       └── types/        # Types matching the API contract
└── docs/                 # PRD, logo and screen design
```

---

## Note: Classification Values Are Enums, Not Lookup Tables

Organization type, support domain and request status are implemented as enums in code, and stored in the database as text (for example `NonProfit`). They are **not** managed in lookup tables.

This choice follows the requirement for a simple system: in the PRD the value lists are fixed (section 3.1), and "dynamic metadata engines" are explicitly out of scope (section 4).

**A real system does need lookup tables**, because:
- A value (for example a new status) can be added, changed or retired without changing code and without rebuilding and redeploying the system.
- The Hebrew labels are kept in one place, the database. Today the value lists appear in three places: the C# enum, `client/src/types/grants.ts` and the API contract.
- A foreign key guarantees that no value that doesn't exist is saved in the database.
- The client can load the filter lists from the API (for example `GET /api/lookups`) instead of keeping them in code.

---

## Answers to the Questions

### Question 1

#### Server

- Add a cache layer (such as an In-Memory Cache or Redis) for filter queries, keyed by a normalized key built from the sorted search parameters, with a short TTL and relevant invalidation/refresh when the data changes.
- Use appropriate HTTP caching (Cache-Control / ETag) for relatively static data, such as fixed filter values.

#### Client

- Use the caching and deduplication of a query management library (such as React Query or RTK Query), so that identical requests do not produce duplicate calls.
- Debounce free-text fields, so that fast typing does not send a request on every keystroke.

### Question 2

The AI provider is hidden behind a single interface, `IQueryParser` (Application layer). The search service depends only on this interface, so it does not know which provider is used. Every provider (or mock) is a separate implementation in the Infrastructure layer, and the active one is chosen in `appsettings.json`:

```json
"QueryParser": {
  "Provider": "Keyword",
  "Claude": {
    "Model": "claude-opus-5-5",
    "MaxTokens": 4096
  }
}
```

- **Switching providers** is a configuration change, with no code change: `"Keyword"` uses the rule-based `KeywordQueryParser` (which also serves as the mock/offline option), and `"Claude"` uses `ClaudeQueryParser`.
- **Adding a new provider** means writing one new class that implements `IQueryParser`, adding its own settings section (model, limits), and registering it in `DependencyInjection.cs` under a new `Provider` value. Nothing else in the system changes.
- **Provider details stay inside the provider:** the SDK, prompt, model and response format live only in its implementation, and its settings are in a separate section. API keys are read from environment variables, not from `appsettings.json`.
- **Safe switching:** an AI provider is wrapped in `FallbackQueryParser`, so if it fails or is unavailable the query is parsed by `KeywordQueryParser` and the search still works.

### Question 3

#### Server

- Use server-side pagination (`page` and `pageSize`, or cursor/keyset pagination for very large tables), so thousands of records are never loaded into memory.
- Filter and sort in the database, not in memory.
- Add indexes, including composite ones, on the common filter columns (status, domain, organization type, year).

#### Client

- Use paging, or virtualization (e.g. `@tanstack/react-virtual`) to render only the visible rows of long lists.
- Show loading indicators and the total number of results.
- Sync the filters, sort and page with the URL query string.
