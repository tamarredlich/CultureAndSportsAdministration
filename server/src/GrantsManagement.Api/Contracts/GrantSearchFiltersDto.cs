using System.ComponentModel.DataAnnotations;
using GrantsManagement.Application.Domain;

namespace GrantsManagement.Api.Contracts;

public sealed record GrantSearchFiltersDto(
    OrganizationType? OrganizationType = null,
    SupportDomain? Domain = null,
    RequestStatus? Status = null,
    [Range(2000, 2100)] int? Year = null)
{
    public GrantSearchFilters ToFilters() => new(OrganizationType, Domain, Status, Year);

    public static GrantSearchFiltersDto From(GrantSearchFilters filters) =>
        new(filters.OrganizationType, filters.Domain, filters.Status, filters.Year);
}
