using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;
using Facturacion.Domain.Common;

namespace Facturacion.Application.Services;

public partial class ClienteService
{
    partial void OnCreating(Cliente entity, ClienteDto dto) { }
    partial void OnUpdating(Cliente entity, ClienteDto dto) { }
    partial void OnDeleting(Cliente entity) { }
    static partial void AfterMap(Cliente entity, ClienteDto dto) { }
}