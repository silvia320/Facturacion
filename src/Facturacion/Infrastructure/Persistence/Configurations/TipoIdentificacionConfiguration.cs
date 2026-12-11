using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class TipoIdentificacionConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<TipoIdentificacion> b)
    {
    }
}