using Anthropic;
using GrantsManagement.Application.Abstractions;
using GrantsManagement.Infrastructure.Persistence;
using GrantsManagement.Infrastructure.QueryParsing;
using GrantsManagement.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace GrantsManagement.Infrastructure;

public static class DependencyInjection
{
    private const string ConnectionStringName = "Grants";
    private const string QueryParserProviderKey = "QueryParser:Provider";
    private const string KeywordProvider = "Keyword";
    private const string ClaudeProvider = "Claude";

    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString(ConnectionStringName)
            ?? throw new InvalidOperationException($"Connection string '{ConnectionStringName}' is not configured.");

        services.AddDbContext<GrantsDbContext>(options => options.UseSqlite(connectionString));
        services.AddScoped<DatabaseInitializer>();
        services.AddScoped<IGrantRequestRepository, GrantRequestRepository>();
        services.AddScoped<ISavedQueryRepository, SavedQueryRepository>();
        services.AddQueryParser(configuration[QueryParserProviderKey] ?? KeywordProvider, configuration);

        return services;
    }

    /// <summary>Creates the database and seeds it on first run.</summary>
    public static async Task InitializeDatabaseAsync(this IServiceProvider services, CancellationToken cancellationToken = default)
    {
        await using var scope = services.CreateAsyncScope();
        var initializer = scope.ServiceProvider.GetRequiredService<DatabaseInitializer>();
        await initializer.InitializeAsync(cancellationToken);
    }

    private static void AddQueryParser(this IServiceCollection services, string provider, IConfiguration configuration)
    {
        switch (provider)
        {
            case KeywordProvider:
                services.AddSingleton<IQueryParser, KeywordQueryParser>();
                break;
            case ClaudeProvider:
                services.AddClaudeQueryParser(configuration);
                break;
            default:
                throw new InvalidOperationException($"Unknown query parser provider '{provider}' ({QueryParserProviderKey}).");
        }
    }

    private static void AddClaudeQueryParser(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<ClaudeQueryParserOptions>(configuration.GetSection(ClaudeQueryParserOptions.SectionName));

        // The parameterless client reads ANTHROPIC_API_KEY or the profile saved by `ant auth login`, so no secret lives in appsettings.
        services.AddSingleton(_ => new AnthropicClient());
        services.AddSingleton<ClaudeQueryParser>();
        services.AddSingleton<KeywordQueryParser>();
        services.AddSingleton<IQueryParser>(provider => new FallbackQueryParser(
            primary: provider.GetRequiredService<ClaudeQueryParser>(),
            fallback: provider.GetRequiredService<KeywordQueryParser>(),
            provider.GetRequiredService<ILogger<FallbackQueryParser>>()));
    }
}
