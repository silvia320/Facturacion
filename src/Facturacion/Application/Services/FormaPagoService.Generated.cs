using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class FormaPagoService : IFormaPagoService
{
    private readonly IRepository<FormaPago> _repo;
    private readonly IValidator<FormaPagoDto> _validator;

    public FormaPagoService(IRepository<FormaPago> repo, IValidator<FormaPagoDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<FormaPagoDto>> SearchAsync(CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<FormaPago>(q =>
        {
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<FormaPagoDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(ct);

    public async Task<FormaPagoDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<FormaPagoDto> CreateAsync(FormaPagoDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new FormaPago();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<FormaPagoDto?> UpdateAsync(int id, FormaPagoDto dto, CancellationToken ct = default)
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

    private static void Apply(FormaPago e, FormaPagoDto d, bool isNew)
    {
        e.Nombre = d.Nombre.Trim();
    }

    private static FormaPagoDto Map(FormaPago e)
    {
        var d = new FormaPagoDto
        {
            Id = e.Id,
            Nombre = e.Nombre,
        };
        AfterMap(e, d);
        return d;
    }

    
    partial void OnCreating(FormaPago entity, FormaPagoDto dto);
    partial void OnUpdating(FormaPago entity, FormaPagoDto dto);
    partial void OnDeleting(FormaPago entity);
    static partial void AfterMap(FormaPago entity, FormaPagoDto dto);
}