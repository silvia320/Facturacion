using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FacturaConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<Factura> b)
    {
    }
}