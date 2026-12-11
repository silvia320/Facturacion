using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IClienteService : ICrudService<ClienteDto, int>
{
    Task<IReadOnlyList<ClienteDto>> SearchAsync(int? TipoIdentificacionId = null, CancellationToken ct = default);
}