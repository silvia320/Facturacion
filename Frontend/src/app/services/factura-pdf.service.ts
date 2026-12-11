import { Injectable, inject } from '@angular/core';
import { firstValueFrom, forkJoin } from 'rxjs';
import { ClienteService } from './cliente.service';
import { FacturaDetalleService } from './factura-detalle.service';
import { FacturaService } from './factura.service';
import { LookupService } from './lookup.service';
import { ProductoService } from './producto.service';
import { TipoIdentificacionService } from './tipo-identificacion.service';
import { FilaListado, construirFactura, construirListado, moneda } from './pdf/factura-pdf.builder';

@Injectable({ providedIn: 'root' })
export class FacturaPdfService {
  private readonly facturas = inject(FacturaService);
  private readonly clientes = inject(ClienteService);
  private readonly detalles = inject(FacturaDetalleService);
  private readonly productos = inject(ProductoService);
  private readonly tipos = inject(TipoIdentificacionService);
  private readonly lookups = inject(LookupService);

  readonly moneda = moneda;

  async factura(id: number): Promise<void> {
    const factura = await firstValueFrom(this.facturas.get(id));
    const [cliente, detalles, productos, tipos, pagos] = await firstValueFrom(
      forkJoin([
        this.clientes.get(factura.ClienteId),
        this.detalles.list({ FacturaId: id }),
        this.productos.list(),
        this.tipos.list(),
        this.lookups.get('forma-pago')
      ])
    );

    const doc = construirFactura({
      factura,
      cliente,
      tipoIdentificacion: tipos.find(t => t.Id === cliente.TipoIdentificacionId)?.Codigo ?? 'ID',
      formaPago: pagos.find(p => String(p.Id) === String(factura.FormaPagoId))?.Label ?? '',
      lineas: detalles.map(detalle => ({
        detalle,
        codigo: productos.find(p => p.Id === detalle.ProductoId)?.Codigo ?? ''
      }))
    });

    doc.save(`Factura-${factura.Numero.replace(/[^\w.-]+/g, '_')}.pdf`);
  }

  listado(filas: FilaListado[], filtro: string): void {
    const doc = construirListado(filas, filtro);
    doc.save(`Reporte-facturas-${new Date().toISOString().slice(0, 10)}.pdf`);
  }
}
