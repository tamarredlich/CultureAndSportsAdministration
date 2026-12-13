using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Abstractions;

public interface ISavedQueryRepository
{
    /// <summary>Returns all saved queries, newest first.</summary>
    Task<IReadOnlyList<SavedQuery>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<bool> NameExistsAsync(string name, CancellationToken cancellationToken = default);

    Task<SavedQuery> AddAsync(SavedQuery savedQuery, CancellationToken cancellationToken = default);

    /// <returns><c>false</c> when no saved query has the given id.</returns>
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
