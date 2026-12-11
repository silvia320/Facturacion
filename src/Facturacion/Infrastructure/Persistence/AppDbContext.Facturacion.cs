using Microsoft.EntityFrameworkCore;
using Facturacion.Domain.Entities;

namespace Facturacion.Infrastructure.Persistence;

public partial class AppDbContext
{
    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var lineas = ChangeTracker.Entries<FacturaDetalle>()
            .Where(e => e.State is EntityState.Added or EntityState.Modified or EntityState.Deleted)
            .ToList();

        foreach (var linea in lineas.Where(e => e.State != EntityState.Deleted))
        {
            Calcular(linea.Entity);
        }

        var facturasModificadas = ChangeTracker.Entries<Factura>()
            .Where(e => e.State == EntityState.Modified)
            .Select(e => e.Entity.Id);

        var afectadas = lineas
            .Select(e => e.Entity.FacturaId)
            .Concat(facturasModificadas)
            .Distinct()
            .ToList();

        var filas = await base.SaveChangesAsync(cancellationToken);

        foreach (var facturaId in afectadas)
        {
            await RecalcularTotalesAsync(facturaId, cancellationToken);
        }

        return filas;
    }

    private static void Calcular(FacturaDetalle linea)
    {
        var bruto = Math.Round(linea.Cantidad * linea.PrecioUnitario, 2, MidpointRounding.AwayFromZero);
        linea.Subtotal = bruto - linea.Descuento;
        linea.ValorImpuesto = Math.Round(linea.Subtotal * linea.PorcentajeImpuesto / 100m, 2, MidpointRounding.AwayFromZero);
        linea.Total = linea.Subtotal + linea.ValorImpuesto;
    }

    private async Task RecalcularTotalesAsync(int facturaId, CancellationToken ct)
    {
        var totales = await Set<FacturaDetalle>()
            .Where(x => x.FacturaId == facturaId)
            .GroupBy(x => x.FacturaId)
            .Select(g => new
            {
                Subtotal = g.Sum(x => x.Subtotal),
                Descuento = g.Sum(x => x.Descuento),
                Impuestos = g.Sum(x => x.ValorImpuesto),
                Total = g.Sum(x => x.Total)
            })
            .FirstOrDefaultAsync(ct);

        var subtotal = totales?.Subtotal ?? 0m;
        var descuento = totales?.Descuento ?? 0m;
        var impuestos = totales?.Impuestos ?? 0m;
        var total = totales?.Total ?? 0m;

        await Set<Factura>()
            .Where(x => x.Id == facturaId)
            .ExecuteUpdateAsync(s => s
                .SetProperty(x => x.Subtotal, subtotal)
                .SetProperty(x => x.Descuento, descuento)
                .SetProperty(x => x.Impuestos, impuestos)
                .SetProperty(x => x.Total, total), ct);

        var rastreada = ChangeTracker.Entries<Factura>().FirstOrDefault(e => e.Entity.Id == facturaId);
        if (rastreada is not null)
        {
            await rastreada.ReloadAsync(ct);
        }
    }
}
