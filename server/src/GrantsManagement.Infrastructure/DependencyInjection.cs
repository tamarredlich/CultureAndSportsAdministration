using GrantsManagement.Application.Abstractions;
using GrantsManagement.Infrastructure.Persistence;
using GrantsManagement.Infrastructure.QueryParsing;
using GrantsManagement.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GrantsManagement.Infrastructure;

public static class DependencyInjection
{
    private const string ConnectionStringName = "Grants";
    private const string QueryParserProviderKey = "QueryParser:Provider";
    private const string KeywordProvider = "Keyword";

    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString(ConnectionStringName)
            ?? throw new InvalidOperationException($"Connection string '{ConnectionStringName}' is not configured.");

        services.AddDbContext<GrantsDbContext>(options => options.UseSqlite(connectionString));
        services.AddScoped<DatabaseInitializer>();
        services.AddScoped<IGrantRequestRepository, GrantRequestRepository>();
        services.AddScoped<ISavedQueryRepository, SavedQueryRepository>();
        services.AddQueryParser(configuration[QueryParserProviderKey] ?? KeywordProvider);

        return services;
    }

    /// <summary>Creates the database and seeds it on first run.</summary>
    public static async Task InitializeDatabaseAsync(this IServiceProvider services, CancellationToken cancellationToken = default)
    {
        await using var scope = services.CreateAsyncScope();
        var initializer = scope.ServiceProvider.GetRequiredService<DatabaseInitializer>();
        await initializer.InitializeAsync(cancellationToken);
    }

    private static void AddQueryParser(this IServiceCollection services, string provider)
    {
        switch (provider)
        {
            case KeywordProvider:
                services.AddSingleton<IQueryParser, KeywordQueryParser>();
                break;
            default:
                throw new InvalidOperationException($"Unknown query parser provider '{provider}' ({QueryParserProviderKey}).");
        }
    }
}
