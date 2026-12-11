using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class FacturaService
{
    partial void OnCreating(Factura entity, FacturaDto dto) { }
    partial void OnUpdating(Factura entity, FacturaDto dto) { }
    partial void OnDeleting(Factura entity) { }
    static partial void AfterMap(Factura entity, FacturaDto dto) { }
}