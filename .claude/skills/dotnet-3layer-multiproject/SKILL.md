---
name: dotnet-3layer-multiproject
description: >
  Guideline for implementing small .NET Core services split across dedicated
  projects per layer (Api, Application, Infrastructure) with strict
  ProjectReference boundaries, explicit Dependency Injection, structured logging,
  centralized error handling, and clean, surgical C# code. Use when creating or
  refactoring endpoints, services, repositories, DTOs, project references,
  DI registrations, logging, or exception handling in the server.
---

# .NET Core Multi-Project 3-Layer & Clean DI Skill

## 1. Multi-Project Structure & Dependency Rules
Maintain a dedicated project per layer with strictly unidirectional project references:

- **`<ServiceName>.Api` (Presentation Layer):**
  - **References:** `<ServiceName>.Application` (and `<ServiceName>.Infrastructure` *only* for calling top-level `AddInfrastructure(...)` DI registration in `Program.cs`).
  - **Responsibilities:** Controllers or Minimal APIs, HTTP request/response DTOs, status codes, input validation, and DI composition root (`Program.cs`).
  - **Forbidden:** Direct references to EF Core / SQL / storage libraries or business rule logic.
- **`<ServiceName>.Application` (Business Logic Layer):**
  - **References:** None of the other layer projects (or only shared contracts/abstractions if needed). Defines service interfaces, repository interfaces (`IXxxRepository`), domain/application models, and service implementations.
  - **Responsibilities:** Use-case orchestration, business rules, validation of domain invariants, and mapping between API/application models and persistence models.
  - **Forbidden:** References to `<ServiceName>.Api` or `<ServiceName>.Infrastructure`, `HttpContext`, `IActionResult`, or direct data-access implementations.
- **`<ServiceName>.Infrastructure` (Data Access Layer):**
  - **References:** `<ServiceName>.Application` (to implement `IXxxRepository` and map entities/models).
  - **Responsibilities:** `DbContext`, Dapper/ADO.NET/external data clients, repository implementations, migrations, and layer DI registration (`AddInfrastructure`).
  - **Forbidden:** References to `<ServiceName>.Api`, business workflow decisions, or HTTP concerns.

## 2. Dependency Injection (DI) Rules
- **Constructor Injection Only:** Inject dependencies via primary or standard constructors into `private readonly` fields. Never use Service Locator (`IServiceProvider.GetService`) inside application or data code.
- **Interfaces in Application, Implementations in Infrastructure:** Keep `IXxxRepository` in `<ServiceName>.Application` and concrete `XxxRepository` classes in `<ServiceName>.Infrastructure`.
- **Lifetimes:**
  - `Scoped`: Services, repositories, and `DbContext` per request/unit of work.
  - `Transient`: Lightweight, stateless helpers/mappers without shared mutable state.
  - `Singleton`: Only for genuinely stateless, thread-safe components or caches. Never inject a `Scoped` service into a `Singleton`.
- **Layer Extension Methods:** Expose `AddApplication()` in `<ServiceName>.Application` and `AddInfrastructure(IConfiguration)` in `<ServiceName>.Infrastructure`, and invoke them cleanly in `<ServiceName>.Api/Program.cs`.

## 3. Code Clarity & Surgical Editing
- **Scope Discipline:** Modify only the projects, files, and methods needed for the task. Do not format or alter unrelated code.
- **Async & Cancellation:** Use `async`/`await` end-to-end for I/O and pass `CancellationToken cancellationToken = default` across service and repository methods.
- **Guard Clauses & Early Returns:** Fail fast with clear guard clauses to keep nesting shallow.
- **Naming & Immutability:** Use clear, intention-revealing names; prefer `record` types for immutable DTOs/commands/queries; keep methods focused and cohesive.
- **Logging & Error Handling:** Follow [logging-and-errors.md](logging-and-errors.md) — structured `ILogger<T>` logging, expected failures as typed domain exceptions/results, and a single centralized `IExceptionHandler` returning `ProblemDetails`.

## 4. Implementation Checklist Before Finishing
1. Do `.csproj` `ProjectReference` entries enforce unidirectional dependencies without circular references?
2. Are interfaces defined in `Application` and implemented in `Infrastructure`?
3. Are dependencies injected via constructors with safe lifetimes and `CancellationToken` propagation?
4. Are logs structured, at the right level, and free of sensitive data? Are no exceptions swallowed silently?
5. Do HTTP types and status codes appear only in `<ServiceName>.Api`?
6. Are edits strictly limited to what the task requires?
