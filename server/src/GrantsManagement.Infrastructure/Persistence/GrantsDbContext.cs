using GrantsManagement.Application.Domain;
using Microsoft.EntityFrameworkCore;

namespace GrantsManagement.Infrastructure.Persistence;

public sealed class GrantsDbContext : DbContext
{
    public GrantsDbContext(DbContextOptions<GrantsDbContext> options)
        : base(options)
    {
    }

    public DbSet<GrantRequest> GrantRequests => Set<GrantRequest>();
    public DbSet<SavedQuery> SavedQueries => Set<SavedQuery>();

    protected override void OnModelCreating(ModelBuilder modelBuilder) =>
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(GrantsDbContext).Assembly);
}
