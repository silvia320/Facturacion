using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class TipoIdentificacionService : ITipoIdentificacionService
{
    private readonly IRepository<TipoIdentificacion> _repo;
    private readonly IValidator<TipoIdentificacionDto> _validator;

    public TipoIdentificacionService(IRepository<TipoIdentificacion> repo, IValidator<TipoIdentificacionDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<TipoIdentificacionDto>> SearchAsync(CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<TipoIdentificacion>(q =>
        {
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<TipoIdentificacionDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(ct);

    public async Task<TipoIdentificacionDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<TipoIdentificacionDto> CreateAsync(TipoIdentificacionDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new TipoIdentificacion();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<TipoIdentificacionDto?> UpdateAsync(int id, TipoIdentificacionDto dto, CancellationToken ct = default)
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

    private static void Apply(TipoIdentificacion e, TipoIdentificacionDto d, bool isNew)
    {
        e.Codigo = d.Codigo.Trim();
        e.Nombre = d.Nombre.Trim();
    }

    private static TipoIdentificacionDto Map(TipoIdentificacion e)
    {
        var d = new TipoIdentificacionDto
        {
            Id = e.Id,
            Codigo = e.Codigo,
            Nombre = e.Nombre,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(TipoIdentificacion entity, TipoIdentificacionDto dto);
    partial void OnUpdating(TipoIdentificacion entity, TipoIdentificacionDto dto);
    partial void OnDeleting(TipoIdentificacion entity);
    static partial void AfterMap(TipoIdentificacion entity, TipoIdentificacionDto dto);
}