---
name: implement-server
description: >
  Implements the Grants Management .NET server (Api / Application / Infrastructure
  + SQLite + tests) from the PRD in docs/, phase by phase. Run as
  /implement-server [phase], where phase is one of: scaffold, application,
  infrastructure, api, tests, verify, all (default).
argument-hint: "[scaffold | application | infrastructure | api | tests | verify | all]"
disable-model-invocation: true
---

# Implement the Grants Management Server

Build the backend described in `docs/product_requirements_document_prd.md`.

**Requested phase:** `$ARGUMENTS` (empty means `all`: run every phase below in order).

## Before you start
1. Read `docs/product_requirements_document_prd.md` in full. It is the source of truth for features.
2. Load and follow the `dotnet-3layer-multiproject` skill (including its `logging-and-errors.md`). Every phase must satisfy its rules and its checklist.
3. Use [api-contract.md](api-contract.md) as the exact HTTP contract. The React client will be built against it, so do not change routes or shapes without updating that file.
4. Inspect `server/` first. If a phase's output already exists, continue from what is there instead of recreating it.
5. **Plan and approve each phase:** before writing any code for a phase, follow the plan → approve flow of the `implement-code` skill (`.claude/skills/implement-code/SKILL.md`, steps 2–5). Present that phase's task list, stop until the user approves, then implement and verify it. Ask for approval again before starting the next phase.

## Fixed decisions
- **ServiceName:** `GrantsManagement`. **Target framework:** `net10.0`.
- **Database:** SQLite via EF Core. Pin EF Core packages to `10.*`. An unpinned version pulls a release that does not support `net10.0`.
- **Layout:**
  ```
  server/
  ├── GrantsManagement.slnx
  ├── src/
  │   ├── GrantsManagement.Api/
  │   ├── GrantsManagement.Application/
  │   └── GrantsManagement.Infrastructure/
  └── tests/
      └── GrantsManagement.Tests/
  ```
- **Enums:** use English C# names (`NonProfit`, `LocalAuthority`, `Association`, `CulturalInstitution` / `Culture`, `Sports`, `Museums`, `Libraries` / `Submitted`, `UnderReview`, `Approved`, `Rejected`). Store them as strings in the DB and serialize them as strings in JSON. Hebrew labels belong to the client only.
- **Code quality is the main evaluation criterion:** small, focused files; intention-revealing names; no dead code, no template leftovers (e.g. WeatherForecast), and comments only where they explain *why*.

## Phases

### 1. `scaffold`
- Create the solution, the three `src` projects (`webapi --use-controllers` for Api, `classlib` for the others) and the xUnit test project.
- Wire project references exactly as the skill allows: Api → Application + Infrastructure, Infrastructure → Application, Tests → whatever they test.
- Add packages: EF Core SQLite (Infrastructure), `Microsoft.Extensions.Logging.Abstractions` and `Microsoft.Extensions.DependencyInjection.Abstractions` (Application).
- Remove template files. Fix the HTTP port to `http://localhost:5080` in `launchSettings.json`.
- Run `dotnet build` and fix any errors before continuing.

### 2. `application`
- **Domain:** `GrantRequest`, `SavedQuery`, the three enums, and an immutable `GrantSearchFilters` record (all criteria nullable; `null` = any).
- **Abstractions:** `IGrantRequestRepository`, `ISavedQueryRepository`, and `IQueryParser` (`Task<GrantSearchFilters> ParseAsync(string text, CancellationToken)`). The parser is async so an LLM provider can replace it later (PRD §3.2).
- **Services:** `GrantRequestService` (structured search and free-text search) and `SavedQueryService` (list, create, delete).
- **Domain exceptions:** `NotFoundException`, `ConflictException` (duplicate saved query name).
- `AddApplication()` extension.

### 3. `infrastructure`
- `GrantsDbContext` with entity configurations (string enum conversion, unique index on `RequestNumber` and on saved query `Name`).
- Deterministic seeder: about 60 grant requests across years 2023–2025, using fictional organization names in Hebrew that cover all four organization types. Use a fixed random seed.
- Repository implementations.
- `KeywordQueryParser : IQueryParser`, a rule-based Hebrew parser. It must handle prefixes (ה, ו, ב, ל, ש, מ) and plural forms, such as `לעמותות`, `שאושרו`, `בספורט`, and `ב-2025`. Match more specific phrases first: `מוסד תרבות` is an organization type and must not also set the domain to Culture.
- Choose the parser provider from configuration (`QueryParser:Provider`, default `Keyword`).
- `AddInfrastructure(IConfiguration)` registers the DbContext (connection string `Grants`), the repositories and the parser. Add an initializer that creates and seeds the DB at startup.

### 4. `api`
- Controllers and request/response DTOs exactly per [api-contract.md](api-contract.md).
- Validation through `[ApiController]` and data annotations, with automatic 400 `ValidationProblemDetails`.
- `GlobalExceptionHandler : IExceptionHandler` maps `NotFoundException`→404, `ConflictException`→409 and anything else→500 (logged once), all as `ProblemDetails`.
- `JsonStringEnumConverter`, plus CORS for the Vite dev origin `http://localhost:5173`.
- Keep `Program.cs` short: `AddApplication()`, `AddInfrastructure(...)`, then the pipeline.
- Update `GrantsManagement.Api.http` with one sample request per endpoint.

### 5. `tests`
- `KeywordQueryParserTests`: a `[Theory]` covering every enum value, prefixes and plurals, years, the PRD example sentence, the `מוסד תרבות` vs `תרבות` case, and unrecognized text (returns empty filters).
- Service tests for `SavedQueryService` (duplicate name → conflict, delete missing → not found), using in-memory SQLite or hand-written fakes. Do not add a mocking library unless it is clearly needed.
- Repository filter test on in-memory SQLite: filters combine with AND.

### 6. `verify`
- `dotnet build` with 0 warnings and `dotnet test` all green.
- Run the API, call every endpoint (`curl` / `Invoke-RestMethod`), confirm the responses match the contract, then stop the process you started.
- Go through the skill's checklist and report each item.

## Finish
Report briefly: what was built (tree of `server/`), test results, anything skipped or deviating from this plan and why, and how to run it (`dotnet run --project src/GrantsManagement.Api`).
