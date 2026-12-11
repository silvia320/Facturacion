using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ProductoConfiguration : IEntityTypeConfiguration<Producto>
{
    public void Configure(EntityTypeBuilder<Producto> b)
    {
        b.ToTable("producto");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Codigo).HasColumnName("codigo").HasMaxLength(30).IsRequired();
        b.Property(x => x.Nombre).HasColumnName("nombre").HasMaxLength(150).IsRequired();
        b.Property(x => x.PrecioUnitario).HasColumnName("precio_unitario").HasPrecision(18, 2);
        b.Property(x => x.ImpuestoId).HasColumnName("impuesto_id");
        b.Property(x => x.Activo).HasColumnName("activo");
        b.HasIndex(x => x.Codigo).IsUnique();
        b.HasOne(x => x.Impuesto).WithMany(p => p.Productos).HasForeignKey(x => x.ImpuestoId).OnDelete(DeleteBehavior.Restrict);

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<Producto> b);
}