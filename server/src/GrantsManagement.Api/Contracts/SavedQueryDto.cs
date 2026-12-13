using GrantsManagement.Application.Domain;

namespace GrantsManagement.Api.Contracts;

public sealed record SavedQueryDto(int Id, string Name, GrantSearchFiltersDto Filters, DateTimeOffset CreatedAt)
{
    public static SavedQueryDto From(SavedQuery savedQuery) => new(
        savedQuery.Id,
        savedQuery.Name,
        GrantSearchFiltersDto.From(savedQuery.Filters),
        savedQuery.CreatedAt);
}
