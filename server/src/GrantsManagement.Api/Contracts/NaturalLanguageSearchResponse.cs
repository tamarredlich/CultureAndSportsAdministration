using GrantsManagement.Application.Services;

namespace GrantsManagement.Api.Contracts;

public sealed record NaturalLanguageSearchResponse(GrantSearchFiltersDto Filters, IReadOnlyList<GrantRequestDto> Results)
{
    public static NaturalLanguageSearchResponse From(TextSearchResult result) => new(
        GrantSearchFiltersDto.From(result.Filters),
        result.Results.Select(GrantRequestDto.From).ToList());
}
