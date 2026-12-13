using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using Microsoft.Extensions.Logging;

namespace GrantsManagement.Application.Services;

public sealed class GrantRequestService : IGrantRequestService
{
    private readonly IGrantRequestRepository _grantRequestRepository;
    private readonly IQueryParser _queryParser;
    private readonly ILogger<GrantRequestService> _logger;

    public GrantRequestService(
        IGrantRequestRepository grantRequestRepository,
        IQueryParser queryParser,
        ILogger<GrantRequestService> logger)
    {
        _grantRequestRepository = grantRequestRepository;
        _queryParser = queryParser;
        _logger = logger;
    }

    public Task<IReadOnlyList<GrantRequest>> SearchAsync(GrantSearchFilters filters, CancellationToken cancellationToken = default) =>
        _grantRequestRepository.SearchAsync(filters, cancellationToken);

    public async Task<TextSearchResult> SearchByTextAsync(string query, CancellationToken cancellationToken = default)
    {
        var filters = await _queryParser.ParseAsync(query, cancellationToken);
        _logger.LogInformation("Free-text query parsed into {Filters}", filters);

        var results = await _grantRequestRepository.SearchAsync(filters, cancellationToken);
        return new TextSearchResult(filters, results);
    }
}
