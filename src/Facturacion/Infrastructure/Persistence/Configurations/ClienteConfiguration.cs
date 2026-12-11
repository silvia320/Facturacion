using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence.Configurations;

public partial class ClienteConfiguration
{
    partial void ConfigureExtra(EntityTypeBuilder<Cliente> b)
    {
    }
}