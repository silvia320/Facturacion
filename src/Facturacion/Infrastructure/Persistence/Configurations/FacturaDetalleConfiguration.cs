using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FacturaDetalleConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<FacturaDetalle> b)
    {
    }
}