using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.Persistence;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace GrantsManagement.Infrastructure.Repositories;

internal sealed class SavedQueryRepository : ISavedQueryRepository
{
    // SQLITE_CONSTRAINT_UNIQUE: https://www.sqlite.org/rescode.html#constraint_unique
    private const int SqliteUniqueConstraintErrorCode = 2067;

    private readonly GrantsDbContext _dbContext;

    public SavedQueryRepository(GrantsDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<SavedQuery>> GetAllAsync(CancellationToken cancellationToken = default) =>
        await _dbContext.SavedQueries
            .AsNoTracking()
            .OrderByDescending(query => query.CreatedAt)
            .ToListAsync(cancellationToken);

    /// <remarks>
    /// The unique index on the name decides, rather than a check before the insert,
    /// so two concurrent saves with the same name cannot both succeed.
    /// </remarks>
    public async Task<SavedQuery?> TryAddAsync(SavedQuery savedQuery, CancellationToken cancellationToken = default)
    {
        var entry = _dbContext.SavedQueries.Add(savedQuery);
        try
        {
            await _dbContext.SaveChangesAsync(cancellationToken);
            return savedQuery;
        }
        catch (DbUpdateException exception) when (IsUniqueConstraintViolation(exception))
        {
            // Stop tracking the rejected row, so a later SaveChanges in this scope does not retry it.
            entry.State = EntityState.Detached;
            return null;
        }
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var deletedCount = await _dbContext.SavedQueries
            .Where(query => query.Id == id)
            .ExecuteDeleteAsync(cancellationToken);

        return deletedCount > 0;
    }

    private static bool IsUniqueConstraintViolation(DbUpdateException exception) =>
        exception.InnerException is SqliteException { SqliteExtendedErrorCode: SqliteUniqueConstraintErrorCode };
}
