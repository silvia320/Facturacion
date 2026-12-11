using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IProductoService : ICrudService<ProductoDto, int>
{
    
    Task<IReadOnlyList<ProductoDto>> SearchAsync(int? ImpuestoId = null, CancellationToken ct = default);
}