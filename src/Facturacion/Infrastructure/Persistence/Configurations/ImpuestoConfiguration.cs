using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ImpuestoConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<Impuesto> b)
    {
    }
}