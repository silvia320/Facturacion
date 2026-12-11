using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IFacturaService : ICrudService<FacturaDto, int>
{
    
    Task<IReadOnlyList<FacturaDto>> SearchAsync(int? ClienteId = null, int? FormaPagoId = null, CancellationToken ct = default);
}