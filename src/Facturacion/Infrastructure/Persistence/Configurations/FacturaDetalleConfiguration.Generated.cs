using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FacturaDetalleConfiguration : IEntityTypeConfiguration<FacturaDetalle>
{
    public void Configure(EntityTypeBuilder<FacturaDetalle> b)
    {
        b.ToTable("factura_detalle");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.FacturaId).HasColumnName("factura_id");
        b.Property(x => x.ProductoId).HasColumnName("producto_id");
        b.Property(x => x.Descripcion).HasColumnName("descripcion").HasMaxLength(250).IsRequired();
        b.Property(x => x.Cantidad).HasColumnName("cantidad").HasPrecision(12, 2);
        b.Property(x => x.PrecioUnitario).HasColumnName("precio_unitario").HasPrecision(18, 2);
        b.Property(x => x.Descuento).HasColumnName("descuento").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.ImpuestoId).HasColumnName("impuesto_id");
        b.Property(x => x.PorcentajeImpuesto).HasColumnName("porcentaje_impuesto").HasPrecision(5, 2).HasDefaultValueSql("0");
        b.Property(x => x.Subtotal).HasColumnName("subtotal").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.ValorImpuesto).HasColumnName("valor_impuesto").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.Total).HasColumnName("total").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.HasOne(x => x.Factura).WithMany(p => p.FacturaDetalles).HasForeignKey(x => x.FacturaId).OnDelete(DeleteBehavior.Cascade);
        b.HasOne(x => x.Producto).WithMany(p => p.FacturaDetalles).HasForeignKey(x => x.ProductoId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.Impuesto).WithMany(p => p.FacturaDetalles).HasForeignKey(x => x.ImpuestoId).OnDelete(DeleteBehavior.Restrict);

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<FacturaDetalle> b);
}