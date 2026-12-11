using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class FacturaDetalleService : IFacturaDetalleService
{
    private readonly IRepository<FacturaDetalle> _repo;
    private readonly IValidator<FacturaDetalleDto> _validator;

    public FacturaDetalleService(IRepository<FacturaDetalle> repo, IValidator<FacturaDetalleDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<FacturaDetalleDto>> SearchAsync(int? FacturaId = null, int? ProductoId = null, int? ImpuestoId = null, CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<FacturaDetalle>(q =>
        {
            if (FacturaId != null) q = q.Where(x => x.FacturaId == FacturaId);
            if (ProductoId != null) q = q.Where(x => x.ProductoId == ProductoId);
            if (ImpuestoId != null) q = q.Where(x => x.ImpuestoId == ImpuestoId);
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<FacturaDetalleDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(null, null, null, ct);

    public async Task<FacturaDetalleDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<FacturaDetalleDto> CreateAsync(FacturaDetalleDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new FacturaDetalle();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<FacturaDetalleDto?> UpdateAsync(int id, FacturaDetalleDto dto, CancellationToken ct = default)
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
        => await _repo.QueryAsync<LookupItem>(q => q.OrderBy(x => x.Descripcion).Select(x => new LookupItem(x.Id, x.Descripcion)), ct);

    private static void Apply(FacturaDetalle e, FacturaDetalleDto d, bool isNew)
    {
        e.FacturaId = d.FacturaId!.Value;
        e.ProductoId = d.ProductoId!.Value;
        e.Descripcion = d.Descripcion.Trim();
        e.Cantidad = d.Cantidad!.Value;
        e.PrecioUnitario = d.PrecioUnitario!.Value;
        e.Descuento = d.Descuento ?? default;   // si no viene, la BD usa su DEFAULT
        e.ImpuestoId = d.ImpuestoId!.Value;
        e.PorcentajeImpuesto = d.PorcentajeImpuesto ?? default;   // si no viene, la BD usa su DEFAULT
        e.Subtotal = d.Subtotal ?? default;   // si no viene, la BD usa su DEFAULT
        e.ValorImpuesto = d.ValorImpuesto ?? default;   // si no viene, la BD usa su DEFAULT
        e.Total = d.Total ?? default;   // si no viene, la BD usa su DEFAULT
    }

    private static FacturaDetalleDto Map(FacturaDetalle e)
    {
        var d = new FacturaDetalleDto
        {
            Id = e.Id,
            FacturaId = e.FacturaId,
            ProductoId = e.ProductoId,
            Descripcion = e.Descripcion,
            Cantidad = e.Cantidad,
            PrecioUnitario = e.PrecioUnitario,
            Descuento = e.Descuento,
            ImpuestoId = e.ImpuestoId,
            PorcentajeImpuesto = e.PorcentajeImpuesto,
            Subtotal = e.Subtotal,
            ValorImpuesto = e.ValorImpuesto,
            Total = e.Total,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(FacturaDetalle entity, FacturaDetalleDto dto);
    partial void OnUpdating(FacturaDetalle entity, FacturaDetalleDto dto);
    partial void OnDeleting(FacturaDetalle entity);
    static partial void AfterMap(FacturaDetalle entity, FacturaDetalleDto dto);
}