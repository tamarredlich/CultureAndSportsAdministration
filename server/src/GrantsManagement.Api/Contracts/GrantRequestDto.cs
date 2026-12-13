using GrantsManagement.Application.Domain;

namespace GrantsManagement.Api.Contracts;

public sealed record GrantRequestDto(
    int Id,
    string RequestNumber,
    string OrganizationName,
    OrganizationType OrganizationType,
    SupportDomain Domain,
    RequestStatus Status,
    int Year,
    decimal RequestedAmount)
{
    public static GrantRequestDto From(GrantRequest request) => new(
        request.Id,
        request.RequestNumber,
        request.OrganizationName,
        request.OrganizationType,
        request.Domain,
        request.Status,
        request.Year,
        request.RequestedAmount);
}
