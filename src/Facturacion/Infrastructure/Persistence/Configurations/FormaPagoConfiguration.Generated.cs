using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FormaPagoConfiguration : IEntityTypeConfiguration<FormaPago>
{
    public void Configure(EntityTypeBuilder<FormaPago> b)
    {
        b.ToTable("forma_pago");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Nombre).HasColumnName("nombre").HasMaxLength(60).IsRequired();
        b.HasIndex(x => x.Nombre).IsUnique();

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<FormaPago> b);
}