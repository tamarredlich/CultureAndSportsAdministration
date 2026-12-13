using GrantsManagement.Application.Services;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace GrantsManagement.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.TryAddSingleton(TimeProvider.System);
        services.AddScoped<IGrantRequestService, GrantRequestService>();
        services.AddScoped<ISavedQueryService, SavedQueryService>();
        return services;
    }
}
