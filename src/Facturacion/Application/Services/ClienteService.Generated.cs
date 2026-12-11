using FluentValidation;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;
using Facturacion.Domain.Entities;

namespace Facturacion.Application.Services;

public partial class ClienteService : IClienteService
{
    private readonly IRepository<Cliente> _repo;
    private readonly IValidator<ClienteDto> _validator;

    public ClienteService(IRepository<Cliente> repo, IValidator<ClienteDto> validator)
    {
        _repo = repo;
        _validator = validator;
    }

    public async Task<IReadOnlyList<ClienteDto>> SearchAsync(int? TipoIdentificacionId = null, CancellationToken ct = default)
    {
        var items = await _repo.QueryAsync<Cliente>(q =>
        {
            if (TipoIdentificacionId != null) q = q.Where(x => x.TipoIdentificacionId == TipoIdentificacionId);
            return q.OrderBy(x => x.Id);
        }, ct);
        return items.Select(Map).ToList();
    }

    public Task<IReadOnlyList<ClienteDto>> GetAllAsync(CancellationToken ct = default) => SearchAsync(null, ct);

    public async Task<ClienteDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repo.FindAsync(id, ct);
        return e is null ? null : Map(e);
    }

    public async Task<ClienteDto> CreateAsync(ClienteDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        var e = new Cliente();
        Apply(e, dto, true);
        OnCreating(e, dto);
        await _repo.AddAsync(e, ct);
        return Map(e);
    }

    public async Task<ClienteDto?> UpdateAsync(int id, ClienteDto dto, CancellationToken ct = default)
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

    private static void Apply(Cliente e, ClienteDto d, bool isNew)
    {
        e.TipoIdentificacionId = d.TipoIdentificacionId!.Value;
        e.Identificacion = d.Identificacion.Trim();
        e.Nombre = d.Nombre.Trim();
        e.Email = d.Email;
        e.Telefono = d.Telefono;
        e.Direccion = d.Direccion;
        e.Activo = d.Activo;
    }

    private static ClienteDto Map(Cliente e)
    {
        var d = new ClienteDto
        {
            Id = e.Id,
            TipoIdentificacionId = e.TipoIdentificacionId,
            Identificacion = e.Identificacion,
            Nombre = e.Nombre,
            Email = e.Email,
            Telefono = e.Telefono,
            Direccion = e.Direccion,
            Activo = e.Activo,
        };
        AfterMap(e, d);
        return d;
    }

    partial void OnCreating(Cliente entity, ClienteDto dto);
    partial void OnUpdating(Cliente entity, ClienteDto dto);
    partial void OnDeleting(Cliente entity);
    static partial void AfterMap(Cliente entity, ClienteDto dto);
}