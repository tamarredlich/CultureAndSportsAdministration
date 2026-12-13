using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace GrantsManagement.Infrastructure.Repositories;

internal sealed class GrantRequestRepository : IGrantRequestRepository
{
    private readonly GrantsDbContext _dbContext;

    public GrantRequestRepository(GrantsDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<GrantRequest>> SearchAsync(GrantSearchFilters filters, CancellationToken cancellationToken = default)
    {
        var query = _dbContext.GrantRequests.AsNoTracking();

        if (filters.OrganizationType is { } organizationType)
        {
            query = query.Where(request => request.OrganizationType == organizationType);
        }

        if (filters.Domain is { } domain)
        {
            query = query.Where(request => request.Domain == domain);
        }

        if (filters.Status is { } status)
        {
            query = query.Where(request => request.Status == status);
        }

        if (filters.Year is { } year)
        {
            query = query.Where(request => request.Year == year);
        }

        return await query
            .OrderByDescending(request => request.Year)
            .ThenBy(request => request.RequestNumber)
            .ToListAsync(cancellationToken);
    }
}
