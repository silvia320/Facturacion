using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class ProductoService : IProductoService
{
    private readonly IRepository<Producto> _repo;
    private readonly IValidator<ProductoDto> _validator;

    public ProductoService(IRepository<Producto> repo, IValidator<ProductoDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<ProductoDto>> SearchAsync(int? ImpuestoId = null, CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<Producto>(q =>
        {
            if (ImpuestoId != null) q = q.Where(x => x.ImpuestoId == ImpuestoId);
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<ProductoDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(null, ct);

    public async Task<ProductoDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<ProductoDto> CreateAsync(ProductoDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new Producto();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<ProductoDto?> UpdateAsync(int id, ProductoDto dto, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        if (e is null) return null;
        await _validator.ValidateAndThrowAsync(dto, ct);
        Apply(e, dto, false);
        OnUpdating(e, dto);
        await _repo.UpdateAsync(e, ct);
        return Map(e);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        if (e is null) return false;
        OnDeleting(e);
        await _repo.DeleteAsync(e, ct);
        return true;
    }

    
    public async Task<IReadOnlyList<LookupItem>> LookupAsync(CancellationToken ct = default)
        => await _repo.QueryAsync<LookupItem>(q => q.OrderBy(x => x.Nombre).Select(x => new LookupItem(x.Id, x.Nombre)), ct);

    private static void Apply(Producto e, ProductoDto d, bool isNew)
    {
        e.Codigo = d.Codigo.Trim();
        e.Nombre = d.Nombre.Trim();
        e.PrecioUnitario = d.PrecioUnitario!.Value;
        e.ImpuestoId = d.ImpuestoId!.Value;
        e.Activo = d.Activo;
    }

    private static ProductoDto Map(Producto e)
    {
        var d = new ProductoDto
        {
            Id = e.Id,
            Codigo = e.Codigo,
            Nombre = e.Nombre,
            PrecioUnitario = e.PrecioUnitario,
            ImpuestoId = e.ImpuestoId,
            Activo = e.Activo,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(Producto entity, ProductoDto dto);
    partial void OnUpdating(Producto entity, ProductoDto dto);
    partial void OnDeleting(Producto entity);
    static partial void AfterMap(Producto entity, ProductoDto dto);
}