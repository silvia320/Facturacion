using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public partial interface IFacturaDetalleService : ICrudService<FacturaDetalleDto, int>
{
    Task<IReadOnlyList<FacturaDetalleDto>> SearchAsync(int? FacturaId = null, int? ProductoId = null, int? ImpuestoId = null, CancellationToken ct = default);
}