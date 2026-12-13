using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GrantsManagement.Infrastructure.Persistence;

internal sealed class DatabaseInitializer
{
    private readonly GrantsDbContext _dbContext;
    private readonly ILogger<DatabaseInitializer> _logger;

    public DatabaseInitializer(GrantsDbContext dbContext, ILogger<DatabaseInitializer> logger)
    {
        _dbContext = dbContext;
        _logger = logger;
    }

    public async Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        await _dbContext.Database.EnsureCreatedAsync(cancellationToken);
        if (await _dbContext.GrantRequests.AnyAsync(cancellationToken))
        {
            return;
        }

        var grantRequests = GrantsDataSeeder.CreateGrantRequests();
        _dbContext.GrantRequests.AddRange(grantRequests);
        await _dbContext.SaveChangesAsync(cancellationToken);

        _logger.LogInformation("Database seeded with {GrantRequestCount} grant requests", grantRequests.Count);
    }
}
