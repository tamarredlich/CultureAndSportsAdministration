# Grants Management API Contract

Base URL (dev): `http://localhost:5080/api`. JSON uses camelCase, and enums are serialized as strings.
All errors are returned as RFC 7807 `ProblemDetails` (`application/problem+json`).

## Enum values
| Field | Values |
|---|---|
| `organizationType` | `NonProfit`, `LocalAuthority`, `Association`, `CulturalInstitution` |
| `domain` | `Culture`, `Sports`, `Museums`, `Libraries` |
| `status` | `Submitted`, `UnderReview`, `Approved`, `Rejected` |
| `year` | integer, 2000–2100 (seed data: 2023–2025) |

## Shared shapes
```jsonc
// GrantSearchFilters: every field is optional; omitted / null means "any"
{ "organizationType": "NonProfit", "domain": "Sports", "status": "Approved", "year": 2025 }

// GrantRequest
{
  "id": 1,
  "requestNumber": "2025-0001",
  "organizationName": "עמותת אור לקהילה",
  "organizationType": "NonProfit",
  "domain": "Sports",
  "status": "Approved",
  "year": 2025,
  "requestedAmount": 120000
}

// SavedQuery
{ "id": 3, "name": "עמותות שאושרו 2025", "filters": { /* GrantSearchFilters */ }, "createdAt": "2026-12-13T10:00:00Z" }
```

## Endpoints

### `GET /api/grant-requests`
Structured search. Query string: any subset of `organizationType`, `domain`, `status`, `year`. With no parameters it returns all requests.
- `200` → `GrantRequest[]`, ordered by year (descending), then request number
- `400` → invalid enum value or out-of-range year

### `POST /api/grant-requests/natural-language-search`
Free-text (Hebrew) search.
```json
{ "query": "הצג בקשות שאושרו לעמותות בספורט ב-2025" }
```
- `query`: required, 1–500 chars
- `200` →
  ```json
  { "filters": { "organizationType": "NonProfit", "domain": "Sports", "status": "Approved", "year": 2025 }, "results": [ /* GrantRequest[] */ ] }
  ```
  If nothing is recognized, `filters` is empty and `results` contains all requests.
- `400` → missing or too-long query

### `GET /api/saved-queries`
- `200` → `SavedQuery[]`, newest first

### `POST /api/saved-queries`
```json
{ "name": "עמותות שאושרו 2025", "filters": { "organizationType": "NonProfit", "status": "Approved", "year": 2025 } }
```
- `name`: required, 1–100 chars (trimmed)
- `201` → the created `SavedQuery`, with a `Location` header
- `400` → validation error · `409` → a saved query with this name already exists

### `DELETE /api/saved-queries/{id}`
- `204` → deleted · `404` → not found
