using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Abstractions;

public interface IGrantRequestRepository
{
    /// <summary>Returns the requests matching all given filters, ordered by year (newest first), then request number.</summary>
    Task<IReadOnlyList<GrantRequest>> SearchAsync(GrantSearchFilters filters, CancellationToken cancellationToken = default);
}
