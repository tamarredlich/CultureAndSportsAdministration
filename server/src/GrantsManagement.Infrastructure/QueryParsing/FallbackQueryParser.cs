using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using Microsoft.Extensions.Logging;

namespace GrantsManagement.Infrastructure.QueryParsing;

/// <summary>
/// Tries the primary parser and, if it fails (network error, rate limit, refusal...),
/// answers with the fallback parser so free-text search keeps working.
/// </summary>
internal sealed class FallbackQueryParser : IQueryParser
{
    private readonly IQueryParser _primary;
    private readonly IQueryParser _fallback;
    private readonly ILogger<FallbackQueryParser> _logger;

    public FallbackQueryParser(IQueryParser primary, IQueryParser fallback, ILogger<FallbackQueryParser> logger)
    {
        _primary = primary;
        _fallback = fallback;
        _logger = logger;
    }

    public async Task<GrantSearchFilters> ParseAsync(string text, CancellationToken cancellationToken = default)
    {
        try
        {
            return await _primary.ParseAsync(text, cancellationToken);
        }
        // Checks the caller's token rather than the exception type: an HTTP timeout also throws
        // an OperationCanceledException, and it should fall back like any other failure.
        catch (Exception exception) when (!cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(
                exception,
                "{PrimaryParser} failed; falling back to {FallbackParser}",
                _primary.GetType().Name,
                _fallback.GetType().Name);

            return await _fallback.ParseAsync(text, cancellationToken);
        }
    }
}
