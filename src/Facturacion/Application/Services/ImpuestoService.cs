using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;


public partial class ImpuestoService
{
    partial void OnCreating(Impuesto entity, ImpuestoDto dto) { }
    partial void OnUpdating(Impuesto entity, ImpuestoDto dto) { }
    partial void OnDeleting(Impuesto entity) { }
    static partial void AfterMap(Impuesto entity, ImpuestoDto dto) { }
}