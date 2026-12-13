using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Services;

public interface IGrantRequestService
{
    Task<IReadOnlyList<GrantRequest>> SearchAsync(GrantSearchFilters filters, CancellationToken cancellationToken = default);

    Task<TextSearchResult> SearchByTextAsync(string query, CancellationToken cancellationToken = default);
}
