namespace GrantsManagement.Application.Domain;

/// <summary>Search criteria for grant requests. A <c>null</c> criterion matches any value.</summary>
public sealed record GrantSearchFilters(
    OrganizationType? OrganizationType = null,
    SupportDomain? Domain = null,
    RequestStatus? Status = null,
    int? Year = null);
