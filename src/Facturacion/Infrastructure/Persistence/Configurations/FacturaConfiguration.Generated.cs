using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FacturaConfiguration : IEntityTypeConfiguration<Factura>
{
    public void Configure(EntityTypeBuilder<Factura> b)
    {
        b.ToTable("factura");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Numero).HasColumnName("numero").HasMaxLength(20).IsRequired();
        b.Property(x => x.FechaEmision).HasColumnName("fecha_emision").HasDefaultValueSql("CURRENT_DATE");
        b.Property(x => x.FechaVencimiento).HasColumnName("fecha_vencimiento");
        b.Property(x => x.ClienteId).HasColumnName("cliente_id");
        b.Property(x => x.FormaPagoId).HasColumnName("forma_pago_id");
        b.Property(x => x.Estado).HasColumnName("estado").HasMaxLength(15).IsRequired().HasDefaultValueSql("'BORRADOR'");
        b.Property(x => x.Subtotal).HasColumnName("subtotal").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.Descuento).HasColumnName("descuento").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.Impuestos).HasColumnName("impuestos").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.Total).HasColumnName("total").HasPrecision(18, 2).HasDefaultValueSql("0");
        b.Property(x => x.Observaciones).HasColumnName("observaciones");
        b.HasIndex(x => x.Numero).IsUnique();
        b.HasOne(x => x.Cliente).WithMany(p => p.Facturas).HasForeignKey(x => x.ClienteId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.FormaPago).WithMany(p => p.Facturas).HasForeignKey(x => x.FormaPagoId).OnDelete(DeleteBehavior.Restrict);

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<Factura> b);
}