using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class FacturaService : IFacturaService
{
    private readonly IRepository<Factura> _repo;
    private readonly IValidator<FacturaDto> _validator;

    public FacturaService(IRepository<Factura> repo, IValidator<FacturaDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<FacturaDto>> SearchAsync(int? ClienteId = null, int? FormaPagoId = null, CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<Factura>(q =>
        {
            if (ClienteId != null) q = q.Where(x => x.ClienteId == ClienteId);
            if (FormaPagoId != null) q = q.Where(x => x.FormaPagoId == FormaPagoId);
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<FacturaDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(null, null, ct);

    public async Task<FacturaDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<FacturaDto> CreateAsync(FacturaDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new Factura();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<FacturaDto?> UpdateAsync(int id, FacturaDto dto, CancellationToken ct = default)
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
        => await _repo.QueryAsync<LookupItem>(q => q.OrderBy(x => x.Numero).Select(x => new LookupItem(x.Id, x.Numero)), ct);

    private static void Apply(Factura e, FacturaDto d, bool isNew)
    {
        e.Numero = d.Numero.Trim();
        e.FechaEmision = d.FechaEmision ?? default;   // si no viene, la BD usa su DEFAULT
        e.FechaVencimiento = d.FechaVencimiento;
        e.ClienteId = d.ClienteId!.Value;
        e.FormaPagoId = d.FormaPagoId!.Value;
        e.Estado = d.Estado.Trim();
        e.Subtotal = d.Subtotal ?? default;   // si no viene, la BD usa su DEFAULT
        e.Descuento = d.Descuento ?? default;   // si no viene, la BD usa su DEFAULT
        e.Impuestos = d.Impuestos ?? default;   // si no viene, la BD usa su DEFAULT
        e.Total = d.Total ?? default;   // si no viene, la BD usa su DEFAULT
        e.Observaciones = d.Observaciones;
    }

    private static FacturaDto Map(Factura e)
    {
        var d = new FacturaDto
        {
            Id = e.Id,
            Numero = e.Numero,
            FechaEmision = e.FechaEmision,
            FechaVencimiento = e.FechaVencimiento,
            ClienteId = e.ClienteId,
            FormaPagoId = e.FormaPagoId,
            Estado = e.Estado,
            Subtotal = e.Subtotal,
            Descuento = e.Descuento,
            Impuestos = e.Impuestos,
            Total = e.Total,
            Observaciones = e.Observaciones,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(Factura entity, FacturaDto dto);
    partial void OnUpdating(Factura entity, FacturaDto dto);
    partial void OnDeleting(Factura entity);
    static partial void AfterMap(Factura entity, FacturaDto dto);
}