namespace GrantsManagement.Application.Domain;

public sealed class GrantRequest
{
    public int Id { get; init; }
    public required string RequestNumber { get; init; }
    public required string OrganizationName { get; init; }
    public OrganizationType OrganizationType { get; init; }
    public SupportDomain Domain { get; init; }
    public RequestStatus Status { get; init; }
    public int Year { get; init; }
    public decimal RequestedAmount { get; init; }
}
