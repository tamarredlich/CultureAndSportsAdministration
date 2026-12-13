using GrantsManagement.Application.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GrantsManagement.Infrastructure.Persistence.Configurations;

internal sealed class GrantRequestConfiguration : IEntityTypeConfiguration<GrantRequest>
{
    public void Configure(EntityTypeBuilder<GrantRequest> builder)
    {
        builder.HasKey(request => request.Id);
        builder.HasIndex(request => request.RequestNumber).IsUnique();

        builder.Property(request => request.RequestNumber).HasMaxLength(20);
        builder.Property(request => request.OrganizationName).HasMaxLength(200);
        builder.Property(request => request.OrganizationType).HasConversion<string>().HasMaxLength(30);
        builder.Property(request => request.Domain).HasConversion<string>().HasMaxLength(30);
        builder.Property(request => request.Status).HasConversion<string>().HasMaxLength(30);
    }
}
