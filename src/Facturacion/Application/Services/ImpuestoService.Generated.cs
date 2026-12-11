using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class ImpuestoService : IImpuestoService
{
    private readonly IRepository<Impuesto> _repo;
    private readonly IValidator<ImpuestoDto> _validator;

    public ImpuestoService(IRepository<Impuesto> repo, IValidator<ImpuestoDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<ImpuestoDto>> SearchAsync(CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<Impuesto>(q =>
        {
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<ImpuestoDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(ct);

    public async Task<ImpuestoDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<ImpuestoDto> CreateAsync(ImpuestoDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new Impuesto();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<ImpuestoDto?> UpdateAsync(int id, ImpuestoDto dto, CancellationToken ct = default)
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

    private static void Apply(Impuesto e, ImpuestoDto d, bool isNew)
    {
        e.Nombre = d.Nombre.Trim();
        e.Porcentaje = d.Porcentaje!.Value;
    }

    private static ImpuestoDto Map(Impuesto e)
    {
        var d = new ImpuestoDto
        {
            Id = e.Id,
            Nombre = e.Nombre,
            Porcentaje = e.Porcentaje,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(Impuesto entity, ImpuestoDto dto);
    partial void OnUpdating(Impuesto entity, ImpuestoDto dto);
    partial void OnDeleting(Impuesto entity);
    static partial void AfterMap(Impuesto entity, ImpuestoDto dto);
}