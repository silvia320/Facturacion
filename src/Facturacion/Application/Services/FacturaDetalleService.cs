using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class FacturaDetalleService
{
    partial void OnCreating(FacturaDetalle entity, FacturaDetalleDto dto) { }
    partial void OnUpdating(FacturaDetalle entity, FacturaDetalleDto dto) { }
    partial void OnDeleting(FacturaDetalle entity) { }
    static partial void AfterMap(FacturaDetalle entity, FacturaDetalleDto dto) { }
}