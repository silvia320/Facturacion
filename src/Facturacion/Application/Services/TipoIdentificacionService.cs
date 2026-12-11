using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class TipoIdentificacionService
{
    partial void OnCreating(TipoIdentificacion entity, TipoIdentificacionDto dto) { }
    partial void OnUpdating(TipoIdentificacion entity, TipoIdentificacionDto dto) { }
    partial void OnDeleting(TipoIdentificacion entity) { }
    static partial void AfterMap(TipoIdentificacion entity, TipoIdentificacionDto dto) { }
}