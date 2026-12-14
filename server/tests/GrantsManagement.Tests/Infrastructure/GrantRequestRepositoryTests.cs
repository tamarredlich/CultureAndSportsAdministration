using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.Repositories;

namespace GrantsManagement.Tests.Infrastructure;

public sealed class GrantRequestRepositoryTests : IDisposable
{
    private readonly SqliteTestDatabase _database = new();
    private readonly GrantRequestRepository _repository;

    public GrantRequestRepositoryTests()
    {
        _database.DbContext.GrantRequests.AddRange(
            CreateRequest("2024-0002", OrganizationType.NonProfit, SupportDomain.Sports, RequestStatus.Approved, 2024),
            CreateRequest("2025-0002", OrganizationType.NonProfit, SupportDomain.Culture, RequestStatus.Approved, 2025),
            CreateRequest("2025-0001", OrganizationType.NonProfit, SupportDomain.Sports, RequestStatus.Approved, 2025),
            CreateRequest("2025-0003", OrganizationType.Association, SupportDomain.Sports, RequestStatus.Rejected, 2025));
        _database.DbContext.SaveChanges();
        _database.DbContext.ChangeTracker.Clear();

        _repository = new GrantRequestRepository(_database.DbContext);
    }

    [Fact]
    public async Task SearchAsync_WithoutFilters_ReturnsAllOrderedByYearDescendingThenRequestNumber()
    {
        var results = await _repository.SearchAsync(new GrantSearchFilters());

        Assert.Equal(["2025-0001", "2025-0002", "2025-0003", "2024-0002"], RequestNumbers(results));
    }

    [Fact]
    public async Task SearchAsync_CombinesFiltersWithAnd()
    {
        var filters = new GrantSearchFilters(OrganizationType.NonProfit, SupportDomain.Sports, RequestStatus.Approved, 2025);

        var results = await _repository.SearchAsync(filters);

        Assert.Equal(["2025-0001"], RequestNumbers(results));
    }

    [Fact]
    public async Task SearchAsync_ReturnsEmptyListWhenNothingMatches()
    {
        var results = await _repository.SearchAsync(new GrantSearchFilters(Domain: SupportDomain.Libraries));

        Assert.Empty(results);
    }

    public void Dispose() => _database.Dispose();

    private static IEnumerable<string> RequestNumbers(IEnumerable<GrantRequest> requests) =>
        requests.Select(request => request.RequestNumber);

    private static GrantRequest CreateRequest(
        string requestNumber,
        OrganizationType organizationType,
        SupportDomain domain,
        RequestStatus status,
        int year) => new()
    {
        RequestNumber = requestNumber,
        OrganizationName = "עמותת בדיקה",
        OrganizationType = organizationType,
        Domain = domain,
        Status = status,
        Year = year,
        RequestedAmount = 50_000m,
    };
}
