using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Services;

/// <summary>The filters extracted from a free-text query, together with the requests they match.</summary>
public sealed record TextSearchResult(GrantSearchFilters Filters, IReadOnlyList<GrantRequest> Results);
