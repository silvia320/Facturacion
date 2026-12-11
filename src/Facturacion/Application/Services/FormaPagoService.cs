using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class FormaPagoService
{
    partial void OnCreating(FormaPago entity, FormaPagoDto dto) { }
    partial void OnUpdating(FormaPago entity, FormaPagoDto dto) { }
    partial void OnDeleting(FormaPago entity) { }
    static partial void AfterMap(FormaPago entity, FormaPagoDto dto) { }
}