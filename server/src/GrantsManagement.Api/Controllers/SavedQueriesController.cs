using GrantsManagement.Api.Contracts;
using GrantsManagement.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace GrantsManagement.Api.Controllers;

[ApiController]
[Route("api/saved-queries")]
public sealed class SavedQueriesController : ControllerBase
{
    private readonly ISavedQueryService _savedQueryService;

    public SavedQueriesController(ISavedQueryService savedQueryService)
    {
        _savedQueryService = savedQueryService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<SavedQueryDto>>> GetAll(CancellationToken cancellationToken)
    {
        var savedQueries = await _savedQueryService.GetAllAsync(cancellationToken);
        return Ok(savedQueries.Select(SavedQueryDto.From).ToList());
    }

    [HttpPost]
    public async Task<ActionResult<SavedQueryDto>> Create(CreateSavedQueryRequest request, CancellationToken cancellationToken)
    {
        var savedQuery = await _savedQueryService.CreateAsync(request.Name, request.Filters.ToFilters(), cancellationToken);
        return Created($"/api/saved-queries/{savedQuery.Id}", SavedQueryDto.From(savedQuery));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        await _savedQueryService.DeleteAsync(id, cancellationToken);
        return NoContent();
    }
}
