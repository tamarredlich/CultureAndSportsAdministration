using System.ComponentModel.DataAnnotations;

namespace GrantsManagement.Api.Contracts;

public sealed record CreateSavedQueryRequest(
    [Required, StringLength(100)] string Name,
    [Required] GrantSearchFiltersDto Filters);
