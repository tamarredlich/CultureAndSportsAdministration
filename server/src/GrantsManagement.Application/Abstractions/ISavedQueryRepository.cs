using GrantsManagement.Application.Domain;

namespace GrantsManagement.Application.Abstractions;

public interface ISavedQueryRepository
{
    /// <summary>Returns all saved queries, newest first.</summary>
    Task<IReadOnlyList<SavedQuery>> GetAllAsync(CancellationToken cancellationToken = default);

    /// <returns>The stored query, or <c>null</c> when a saved query with the same name already exists.</returns>
    Task<SavedQuery?> TryAddAsync(SavedQuery savedQuery, CancellationToken cancellationToken = default);

    /// <returns><c>false</c> when no saved query has the given id.</returns>
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
