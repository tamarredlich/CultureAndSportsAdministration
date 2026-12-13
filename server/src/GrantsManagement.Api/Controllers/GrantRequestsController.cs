using GrantsManagement.Api.Contracts;
using GrantsManagement.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace GrantsManagement.Api.Controllers;

[ApiController]
[Route("api/grant-requests")]
public sealed class GrantRequestsController : ControllerBase
{
    private readonly IGrantRequestService _grantRequestService;

    public GrantRequestsController(IGrantRequestService grantRequestService)
    {
        _grantRequestService = grantRequestService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<GrantRequestDto>>> Search(
        [FromQuery] GrantSearchFiltersDto filters,
        CancellationToken cancellationToken)
    {
        var requests = await _grantRequestService.SearchAsync(filters.ToFilters(), cancellationToken);
        return Ok(requests.Select(GrantRequestDto.From).ToList());
    }

    [HttpPost("natural-language-search")]
    public async Task<ActionResult<NaturalLanguageSearchResponse>> SearchByText(
        NaturalLanguageSearchRequest request,
        CancellationToken cancellationToken)
    {
        var result = await _grantRequestService.SearchByTextAsync(request.Query, cancellationToken);
        return Ok(NaturalLanguageSearchResponse.From(result));
    }
}
