# Culture & Sports Administration: Grants Management & Search

Interview project: an internal web app for searching grant requests, with structured filters, free-text Hebrew search and saved queries.
**Clean, readable, well-structured code is the main evaluation criterion.**

## Source of truth
- Requirements: `docs/product_requirements_document_prd.md`
- HTTP contract between client and server: `.claude/skills/implement-server/api-contract.md`

## Stack & layout
- `server/`: .NET 10 Web API, a 3-layer multi-project solution (`GrantsManagement.Api` / `.Application` / `.Infrastructure` + `tests/GrantsManagement.Tests`), EF Core + SQLite
- `client/`: React + TypeScript (Vite), Hebrew RTL UI

## Commands
- `/implement-code <request>`: general command for any code change. It presents a task list, waits for approval, then implements and verifies.
- `/implement-server [phase]`: builds the server from the PRD (phases: scaffold, application, infrastructure, api, tests, verify, all)
- `/implement-client [phase]`: builds the React client from the PRD against the API contract (phases: scaffold, foundation, features, tests, verify, all)
- Server: `dotnet build server/GrantsManagement.slnx` · `dotnet test server/GrantsManagement.slnx` · `dotnet run --project server/src/GrantsManagement.Api` (http://localhost:5080)

## Conventions
- **Plan before code:** every implementation starts with a numbered task list and waits for explicit approval before any file is changed (see `/implement-code`).
- Server code follows the `dotnet-3layer-multiproject` skill (layer boundaries, DI, logging, error handling).
- Client code follows the `react-typescript` and `mui-material-ui` skills (hooks for logic, strict types, theme tokens, RTL, accessibility).
- Enums use English names in code and API; Hebrew display labels live only in the client.
- No template leftovers, dead code or commented-out code. Comments explain *why*, not *what*.

