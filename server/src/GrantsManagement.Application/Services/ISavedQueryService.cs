using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Services;

public interface ISavedQueryService
{
    Task<IReadOnlyList<SavedQuery>> GetAllAsync(CancellationToken cancellationToken = default);

    /// <exception cref="Exceptions.ConflictException">A saved query with the same name already exists.</exception>
    Task<SavedQuery> CreateAsync(string name, GrantSearchFilters filters, CancellationToken cancellationToken = default);

    /// <exception cref="Exceptions.NotFoundException">No saved query has the given id.</exception>
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
