using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class TipoIdentificacionConfiguration : IEntityTypeConfiguration<TipoIdentificacion>
{
    public void Configure(EntityTypeBuilder<TipoIdentificacion> b)
    {
        b.ToTable("tipo_identificacion");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Codigo).HasColumnName("codigo").HasMaxLength(10).IsRequired();
        b.Property(x => x.Nombre).HasColumnName("nombre").HasMaxLength(80).IsRequired();
        b.HasIndex(x => x.Codigo).IsUnique();

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<TipoIdentificacion> b);
}