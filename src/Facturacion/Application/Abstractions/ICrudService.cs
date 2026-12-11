using Facturacion.Application.Dtos;

namespace Facturacion.Application.Abstractions;

public interface ICrudService<TDto, in TKey> where TDto : class
{
    Task<IReadOnlyList<TDto>> GetAllAsync(CancellationToken ct = default);
    Task<TDto?> GetByIdAsync(TKey id, CancellationToken ct = default);
    Task<TDto> CreateAsync(TDto dto, CancellationToken ct = default);
    Task<TDto?> UpdateAsync(TKey id, TDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(TKey id, CancellationToken ct = default);
    Task<IReadOnlyList<LookupItem>> LookupAsync(CancellationToken ct = default);
}