using Microsoft.EntityFrameworkCore;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence;

public partial class AppDbContext
{
    public DbSet<TipoIdentificacion> TipoIdentificacions => Set<TipoIdentificacion>();
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Impuesto> Impuestos => Set<Impuesto>();
    public DbSet<Producto> Productos => Set<Producto>();
    public DbSet<FormaPago> FormaPagos => Set<FormaPago>();
    public DbSet<Factura> Facturas => Set<Factura>();
    public DbSet<FacturaDetalle> FacturaDetalles => Set<FacturaDetalle>();
}