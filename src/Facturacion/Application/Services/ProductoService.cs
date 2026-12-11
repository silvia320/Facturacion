using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class ProductoService
{
    partial void OnCreating(Producto entity, ProductoDto dto) { }
    partial void OnUpdating(Producto entity, ProductoDto dto) { }
    partial void OnDeleting(Producto entity) { }
    static partial void AfterMap(Producto entity, ProductoDto dto) { }
}