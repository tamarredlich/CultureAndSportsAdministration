using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace GrantsManagement.Infrastructure.Repositories;

internal sealed class SavedQueryRepository : ISavedQueryRepository
{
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

    public Task<bool> NameExistsAsync(string name, CancellationToken cancellationToken = default) =>
        _dbContext.SavedQueries.AnyAsync(query => query.Name == name, cancellationToken);

    public async Task<SavedQuery> AddAsync(SavedQuery savedQuery, CancellationToken cancellationToken = default)
    {
        _dbContext.SavedQueries.Add(savedQuery);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return savedQuery;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var deletedCount = await _dbContext.SavedQueries
            .Where(query => query.Id == id)
            .ExecuteDeleteAsync(cancellationToken);

        return deletedCount > 0;
    }
}
