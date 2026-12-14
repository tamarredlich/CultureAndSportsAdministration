using GrantsManagement.Application.Domain;
using GrantsManagement.Application.Exceptions;
using GrantsManagement.Application.Services;
using GrantsManagement.Infrastructure.Repositories;
using GrantsManagement.Tests.Infrastructure;
using Microsoft.Extensions.Logging.Abstractions;

namespace GrantsManagement.Tests.Application;

/// <summary>Runs the service against the real repository, so the duplicate-name rule is enforced by the actual unique index.</summary>
public sealed class SavedQueryServiceTests : IDisposable
{
    private static readonly DateTimeOffset StartTime = new(2026, 12, 13, 10, 0, 0, TimeSpan.Zero);

    // A new instance per call: EF Core tracks owned filters by reference, so one instance cannot belong to two saved queries.
    private static GrantSearchFilters ApprovedNonProfits2025() =>
        new(OrganizationType.NonProfit, Status: RequestStatus.Approved, Year: 2025);

    private readonly SqliteTestDatabase _database = new();
    private readonly AdjustableTimeProvider _timeProvider = new(StartTime);
    private readonly SavedQueryService _service;

    public SavedQueryServiceTests()
    {
        _service = new SavedQueryService(
            new SavedQueryRepository(_database.DbContext),
            _timeProvider,
            NullLogger<SavedQueryService>.Instance);
    }

    [Fact]
    public async Task CreateAsync_TrimsNameAndStampsCreationTime()
    {
        var savedQuery = await _service.CreateAsync("  עמותות שאושרו  ", ApprovedNonProfits2025());

        Assert.Equal("עמותות שאושרו", savedQuery.Name);
        Assert.Equal(ApprovedNonProfits2025(), savedQuery.Filters);
        Assert.Equal(StartTime, savedQuery.CreatedAt);
    }

    [Fact]
    public async Task CreateAsync_ThrowsConflictForDuplicateName()
    {
        await _service.CreateAsync("עמותות שאושרו", ApprovedNonProfits2025());

        await Assert.ThrowsAsync<ConflictException>(() => _service.CreateAsync(" עמותות שאושרו ", new GrantSearchFilters()));
    }

    [Fact]
    public async Task CreateAsync_AfterConflict_StillSavesOtherNames()
    {
        await _service.CreateAsync("עמותות שאושרו", ApprovedNonProfits2025());
        await Assert.ThrowsAsync<ConflictException>(() => _service.CreateAsync("עמותות שאושרו", ApprovedNonProfits2025()));

        await _service.CreateAsync("כל הבקשות", new GrantSearchFilters());

        Assert.Equal(2, (await _service.GetAllAsync()).Count);
    }

    [Fact]
    public async Task GetAllAsync_ReturnsNewestFirst()
    {
        await _service.CreateAsync("ישנה", ApprovedNonProfits2025());
        _timeProvider.Advance(TimeSpan.FromMinutes(1));
        await _service.CreateAsync("חדשה", ApprovedNonProfits2025());

        var savedQueries = await _service.GetAllAsync();

        Assert.Equal(["חדשה", "ישנה"], savedQueries.Select(query => query.Name));
    }

    [Fact]
    public async Task GetAllAsync_LoadsQueryWithoutFiltersAsEmptyFilters()
    {
        await _service.CreateAsync("כל הבקשות", new GrantSearchFilters());
        _database.DbContext.ChangeTracker.Clear();

        var savedQuery = Assert.Single(await _service.GetAllAsync());

        Assert.Equal(new GrantSearchFilters(), savedQuery.Filters);
    }

    [Fact]
    public async Task DeleteAsync_RemovesTheQuery()
    {
        var savedQuery = await _service.CreateAsync("עמותות שאושרו", ApprovedNonProfits2025());

        await _service.DeleteAsync(savedQuery.Id);

        Assert.Empty(await _service.GetAllAsync());
    }

    [Fact]
    public async Task DeleteAsync_ThrowsNotFoundForUnknownId()
    {
        await Assert.ThrowsAsync<NotFoundException>(() => _service.DeleteAsync(999));
    }

    public void Dispose() => _database.Dispose();

    private sealed class AdjustableTimeProvider(DateTimeOffset utcNow) : TimeProvider
    {
        private DateTimeOffset _utcNow = utcNow;

        public override DateTimeOffset GetUtcNow() => _utcNow;

        public void Advance(TimeSpan duration) => _utcNow += duration;
    }
}
