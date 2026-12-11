using Microsoft.EntityFrameworkCore;
using Facturacion.Application.Abstractions;

namespace Facturacion.Infrastructure.Persistence;


public class Repository<T> : IRepository<T> where T : class
{
    protected readonly AppDbContext Db;
    public Repository(AppDbContext db) => Db = db;

    public async Task<IReadOnlyList<TResult>> QueryAsync<TResult>(Func<IQueryable<T>, IQueryable<TResult>> shape, CancellationToken ct = default)
        => await shape(Db.Set<T>().AsNoTracking()).ToListAsync(ct);

    public async Task<T?> FindAsync(object id, CancellationToken ct = default)
        => await Db.Set<T>().FindAsync(new[] { id }, ct);

    public async Task AddAsync(T entity, CancellationToken ct = default)
    {
        await Db.Set<T>().AddAsync(entity, ct);
        await Db.SaveChangesAsync(ct);
    }

    public async Task UpdateAsync(T entity, CancellationToken ct = default)
    {
        Db.Set<T>().Update(entity);
        await Db.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(T entity, CancellationToken ct = default)
    {
        Db.Set<T>().Remove(entity);
        await Db.SaveChangesAsync(ct);
    }
}