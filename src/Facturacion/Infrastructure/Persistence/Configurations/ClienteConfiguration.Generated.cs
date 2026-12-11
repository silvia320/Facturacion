using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ClienteConfiguration : IEntityTypeConfiguration<Cliente>
{
    public void Configure(EntityTypeBuilder<Cliente> b)
    {
        b.ToTable("cliente");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.TipoIdentificacionId).HasColumnName("tipo_identificacion_id");
        b.Property(x => x.Identificacion).HasColumnName("identificacion").HasMaxLength(20).IsRequired();
        b.Property(x => x.Nombre).HasColumnName("nombre").HasMaxLength(150).IsRequired();
        b.Property(x => x.Email).HasColumnName("email").HasMaxLength(120);
        b.Property(x => x.Telefono).HasColumnName("telefono").HasMaxLength(30);
        b.Property(x => x.Direccion).HasColumnName("direccion").HasMaxLength(250);
        b.Property(x => x.Activo).HasColumnName("activo");
        b.HasIndex(x => x.Identificacion).IsUnique();
        b.HasOne(x => x.TipoIdentificacion).WithMany(p => p.Clientes).HasForeignKey(x => x.TipoIdentificacionId).OnDelete(DeleteBehavior.Restrict);

        ConfigureExtra(b);
    }

    partial void ConfigureExtra(EntityTypeBuilder<Cliente> b);
}