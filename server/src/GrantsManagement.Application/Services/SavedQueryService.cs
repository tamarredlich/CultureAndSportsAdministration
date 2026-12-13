using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;
using GrantsManagement.Application.Exceptions;
using Microsoft.Extensions.Logging;

namespace GrantsManagement.Application.Services;

public sealed class SavedQueryService : ISavedQueryService
{
    private readonly ISavedQueryRepository _savedQueryRepository;
    private readonly TimeProvider _timeProvider;
    private readonly ILogger<SavedQueryService> _logger;

    public SavedQueryService(
        ISavedQueryRepository savedQueryRepository,
        TimeProvider timeProvider,
        ILogger<SavedQueryService> logger)
    {
        _savedQueryRepository = savedQueryRepository;
        _timeProvider = timeProvider;
        _logger = logger;
    }

    public Task<IReadOnlyList<SavedQuery>> GetAllAsync(CancellationToken cancellationToken = default) =>
        _savedQueryRepository.GetAllAsync(cancellationToken);

    public async Task<SavedQuery> CreateAsync(string name, GrantSearchFilters filters, CancellationToken cancellationToken = default)
    {
        var trimmedName = name.Trim();
        if (await _savedQueryRepository.NameExistsAsync(trimmedName, cancellationToken))
        {
            throw new ConflictException($"A saved query named '{trimmedName}' already exists.");
        }

        var savedQuery = await _savedQueryRepository.AddAsync(
            new SavedQuery { Name = trimmedName, Filters = filters, CreatedAt = _timeProvider.GetUtcNow() },
            cancellationToken);

        _logger.LogInformation("Saved query {SavedQueryId} created with name {Name}", savedQuery.Id, savedQuery.Name);
        return savedQuery;
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        if (!await _savedQueryRepository.DeleteAsync(id, cancellationToken))
        {
            throw new NotFoundException($"Saved query {id} was not found.");
        }

        _logger.LogInformation("Saved query {SavedQueryId} deleted", id);
    }
}
