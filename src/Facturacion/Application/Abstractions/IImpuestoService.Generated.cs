using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IImpuestoService : ICrudService<ImpuestoDto, int>
{
    
    Task<IReadOnlyList<ImpuestoDto>> SearchAsync(CancellationToken ct = default);
}