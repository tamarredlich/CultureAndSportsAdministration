using GrantsManagement.Application.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace GrantsManagement.Infrastructure.Persistence.Configurations;

internal sealed class SavedQueryConfiguration : IEntityTypeConfiguration<SavedQuery>
{
    public void Configure(EntityTypeBuilder<SavedQuery> builder)
    {
        builder.HasKey(query => query.Id);
        builder.HasIndex(query => query.Name).IsUnique();
        builder.Property(query => query.Name).HasMaxLength(100);

        // SQLite cannot order by DateTimeOffset stored as text; the binary form keeps it sortable.
        builder.Property(query => query.CreatedAt).HasConversion(new DateTimeOffsetToBinaryConverter());

        builder.OwnsOne(query => query.Filters, filters =>
        {
            filters.Property(f => f.OrganizationType).HasColumnName("OrganizationType").HasConversion<string>().HasMaxLength(30);
            filters.Property(f => f.Domain).HasColumnName("Domain").HasConversion<string>().HasMaxLength(30);
            filters.Property(f => f.Status).HasColumnName("Status").HasConversion<string>().HasMaxLength(30);
            filters.Property(f => f.Year).HasColumnName("Year");
        });

        // Without this, a query saved with no filters (all columns null) would load with Filters = null.
        builder.Navigation(query => query.Filters).IsRequired();
    }
}
