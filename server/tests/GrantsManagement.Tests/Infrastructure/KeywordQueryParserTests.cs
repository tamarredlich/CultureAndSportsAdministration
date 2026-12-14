using GrantsManagement.Application.Domain;
using GrantsManagement.Infrastructure.QueryParsing;

namespace GrantsManagement.Tests.Infrastructure;

public sealed class KeywordQueryParserTests
{
    private readonly KeywordQueryParser _parser = new();

    [Theory]
    [InlineData("עמותות", OrganizationType.NonProfit)]
    [InlineData("לעמותה", OrganizationType.NonProfit)]
    [InlineData("רשויות מקומיות", OrganizationType.LocalAuthority)]
    [InlineData("בעירייה", OrganizationType.LocalAuthority)]
    [InlineData("אגודות", OrganizationType.Association)]
    [InlineData("מוסד תרבות", OrganizationType.CulturalInstitution)]
    [InlineData("למוסדות תרבות", OrganizationType.CulturalInstitution)]
    public async Task ParseAsync_RecognizesOrganizationType(string query, OrganizationType expected)
    {
        var filters = await _parser.ParseAsync(query);

        Assert.Equal(new GrantSearchFilters(OrganizationType: expected), filters);
    }

    [Theory]
    [InlineData("תרבות", SupportDomain.Culture)]
    [InlineData("בספורט", SupportDomain.Sports)]
    [InlineData("מוזיאונים", SupportDomain.Museums)]
    [InlineData("לספריות", SupportDomain.Libraries)]
    public async Task ParseAsync_RecognizesDomain(string query, SupportDomain expected)
    {
        var filters = await _parser.ParseAsync(query);

        Assert.Equal(new GrantSearchFilters(Domain: expected), filters);
    }

    [Theory]
    [InlineData("שהוגשו", RequestStatus.Submitted)]
    [InlineData("בבדיקה", RequestStatus.UnderReview)]
    [InlineData("שאושרו", RequestStatus.Approved)]
    [InlineData("דחויות", RequestStatus.Rejected)]
    public async Task ParseAsync_RecognizesStatus(string query, RequestStatus expected)
    {
        var filters = await _parser.ParseAsync(query);

        Assert.Equal(new GrantSearchFilters(Status: expected), filters);
    }

    [Theory]
    [InlineData("2025", 2025)]
    [InlineData("ב-2024", 2024)]
    [InlineData("1999", null)]
    [InlineData("2101", null)]
    public async Task ParseAsync_RecognizesYearOnlyWithinRange(string query, int? expected)
    {
        var filters = await _parser.ParseAsync(query);

        Assert.Equal(new GrantSearchFilters(Year: expected), filters);
    }

    [Fact]
    public async Task ParseAsync_CombinesAllCriteriaOfTheRequirementsExample()
    {
        var filters = await _parser.ParseAsync("הצג בקשות שאושרו לעמותות בספורט ב-2025");

        Assert.Equal(
            new GrantSearchFilters(OrganizationType.NonProfit, SupportDomain.Sports, RequestStatus.Approved, 2025),
            filters);
    }

    [Fact]
    public async Task ParseAsync_DoesNotReadCulturalInstitutionAsCultureDomain()
    {
        var filters = await _parser.ParseAsync("מוסדות תרבות בתחום הספורט");

        Assert.Equal(new GrantSearchFilters(OrganizationType.CulturalInstitution, SupportDomain.Sports), filters);
    }

    [Theory]
    [InlineData("")]
    [InlineData("מה שלום כולם")]
    public async Task ParseAsync_ReturnsEmptyFiltersForUnrecognizedText(string query)
    {
        var filters = await _parser.ParseAsync(query);

        Assert.Equal(new GrantSearchFilters(), filters);
    }
}
