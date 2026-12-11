using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class FormaPagoConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<FormaPago> b)
    {
    }
}