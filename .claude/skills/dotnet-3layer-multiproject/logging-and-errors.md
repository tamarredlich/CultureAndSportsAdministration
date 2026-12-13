# Logging & Error Handling Rules

## 1. Logging Rules (`ILogger<T>`)
- **Use Abstractions in `Application`:** Reference `Microsoft.Extensions.Logging.Abstractions` in `<ServiceName>.Application` so services can inject `ILogger<T>` cleanly without coupling to HTTP or logging providers.
- **Structured & Contextual Logs:** Use structured logging templates (named placeholders, not string interpolation) and include relevant identifiers (such as entity IDs or correlation context when available).
  ```csharp
  // Good
  logger.LogInformation("Saved query {SavedQueryId} created with name {Name}", savedQuery.Id, savedQuery.Name);
  // Bad
  logger.LogInformation($"Saved query {savedQuery.Id} created");
  ```
- **Appropriate Log Levels:**
  - `LogInformation` / `LogDebug`: Meaningful state transitions or diagnostic flow (avoid noisy per-loop logs).
  - `LogWarning`: Expected invalid states, missing items in non-error flows, or recoverable anomalies.
  - `LogError`: Unhandled exceptions, persistence failures, or broken external dependencies (always pass the `Exception` as the first argument).
- **No Sensitive Data:** Never log passwords, tokens, full payloads with PII, or secrets.

## 2. Error Handling & Exception Flow
- **Do Not Swallow Silently:** Never catch an exception only to swallow it without logging or handling it intentionally.
- **Domain/Expected Failures vs. Unexpected Faults:**
  - Represent expected business/validation failures explicitly (e.g., typed result/domain error or a dedicated domain exception such as `NotFoundException` / `ConflictException`) rather than generic `Exception`.
  - Let unexpected faults bubble up to the API layer's centralized exception handler (`IExceptionHandler` / middleware) to log once and return consistent `ProblemDetails` responses.
- **No HTTP Types in Lower Layers:** Keep `HttpContext`, `IActionResult`, and HTTP status codes strictly inside `<ServiceName>.Api`. The Api layer maps domain exceptions to status codes (e.g., not found → 404, conflict → 409, unexpected → 500).
