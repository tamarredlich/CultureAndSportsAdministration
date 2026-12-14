using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.QueryParsing;
using Microsoft.Extensions.Logging.Abstractions;

namespace GrantsManagement.Tests.Infrastructure;

public sealed class FallbackQueryParserTests
{
    private const string Query = "בקשות שאושרו";

    private static readonly GrantSearchFilters PrimaryFilters = new(Status: RequestStatus.Approved);
    private static readonly GrantSearchFilters FallbackFilters = new(Year: 2025);

    [Fact]
    public async Task ParseAsync_ReturnsPrimaryResultWhenPrimarySucceeds()
    {
        var parser = CreateParser(new FixedQueryParser(PrimaryFilters));

        var filters = await parser.ParseAsync(Query);

        Assert.Equal(PrimaryFilters, filters);
    }

    [Fact]
    public async Task ParseAsync_UsesFallbackWhenPrimaryFails()
    {
        var parser = CreateParser(new ThrowingQueryParser(new InvalidOperationException("Claude declined")));

        var filters = await parser.ParseAsync(Query);

        Assert.Equal(FallbackFilters, filters);
    }

    [Fact]
    public async Task ParseAsync_UsesFallbackWhenPrimaryTimesOut()
    {
        // HttpClient reports a timeout as a TaskCanceledException although the caller did not cancel.
        var parser = CreateParser(new ThrowingQueryParser(new TaskCanceledException("The request timed out")));

        var filters = await parser.ParseAsync(Query);

        Assert.Equal(FallbackFilters, filters);
    }

    [Fact]
    public async Task ParseAsync_RethrowsWhenCallerCancels()
    {
        using var cancellation = new CancellationTokenSource();
        await cancellation.CancelAsync();
        var parser = CreateParser(new ThrowingQueryParser(new OperationCanceledException(cancellation.Token)));

        await Assert.ThrowsAsync<OperationCanceledException>(() => parser.ParseAsync(Query, cancellation.Token));
    }

    private static FallbackQueryParser CreateParser(IQueryParser primary) =>
        new(primary, new FixedQueryParser(FallbackFilters), NullLogger<FallbackQueryParser>.Instance);

    private sealed class FixedQueryParser(GrantSearchFilters filters) : IQueryParser
    {
        public Task<GrantSearchFilters> ParseAsync(string text, CancellationToken cancellationToken = default) =>
            Task.FromResult(filters);
    }

    private sealed class ThrowingQueryParser(Exception exception) : IQueryParser
    {
        public Task<GrantSearchFilters> ParseAsync(string text, CancellationToken cancellationToken = default) =>
            Task.FromException<GrantSearchFilters>(exception);
    }
}
