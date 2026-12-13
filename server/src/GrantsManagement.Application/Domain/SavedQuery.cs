namespace GrantsManagement.Application.Domain;

public sealed class SavedQuery
{
    public int Id { get; init; }
    public required string Name { get; init; }
    public required GrantSearchFilters Filters { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
}
