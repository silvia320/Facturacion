using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IFormaPagoService : ICrudService<FormaPagoDto, int>
{
    
    Task<IReadOnlyList<FormaPagoDto>> SearchAsync(CancellationToken ct = default);
}