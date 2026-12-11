using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface ITipoIdentificacionService : ICrudService<TipoIdentificacionDto, int>
{
    
    Task<IReadOnlyList<TipoIdentificacionDto>> SearchAsync(CancellationToken ct = default);
}