using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ImpuestoConfiguration : IEntityTypeConfiguration<Impuesto>
{
    public void Configure(EntityTypeBuilder<Impuesto> b)
    {
        b.ToTable("impuesto");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Nombre).HasColumnName("nombre").HasMaxLength(60).IsRequired();
        b.Property(x => x.Porcentaje).HasColumnName("porcentaje").HasPrecision(5, 2);
        b.HasIndex(x => x.Nombre).IsUnique();

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<Impuesto> b);
}