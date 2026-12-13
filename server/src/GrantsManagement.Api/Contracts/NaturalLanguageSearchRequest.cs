using System.ComponentModel.DataAnnotations;

namespace GrantsManagement.Api.Contracts;

public sealed record NaturalLanguageSearchRequest([Required, StringLength(500)] string Query);
