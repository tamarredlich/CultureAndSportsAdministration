using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Abstractions;

/// <summary>
/// Translates a free-text (Hebrew) query into structured filters.
/// Async so that remote providers, such as an LLM API, can implement it.
/// </summary>
public interface IQueryParser
{
    Task<GrantSearchFilters> ParseAsync(string text, CancellationToken cancellationToken = default);
}
