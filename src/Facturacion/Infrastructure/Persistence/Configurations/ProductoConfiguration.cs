using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ProductoConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<Producto> b)
    {
    }
}