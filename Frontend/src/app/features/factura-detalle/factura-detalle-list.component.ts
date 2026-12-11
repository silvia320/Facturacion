import { Component, inject } from '@angular/core';
import { FacturaDetalle } from '../../../types/factura-detalle';
import { FacturaDetalleService } from '../../services/factura-detalle.service';
import { FacturaPdfService } from '../../services/factura-pdf.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { ColumnMeta } from '../../shared/crud/entity-meta';
import { FacturaDetalleFormComponent } from './factura-detalle-form.component';
import { FACTURA_DETALLE_META } from './factura-detalle.meta';

@Component({
  selector: 'app-factura-detalle-list',
  templateUrl: './factura-detalle-list.component.html',
  standalone: false
})
export class FacturaDetalleListComponent extends CrudListBase<FacturaDetalle> {
  private readonly pdf = inject(FacturaPdfService);
  private readonly dinero = new Set(['PrecioUnitario', 'Descuento', 'Subtotal', 'ValorImpuesto', 'Total']);
  generando = false;

  constructor() {
    super(inject(FacturaDetalleService), FACTURA_DETALLE_META, FacturaDetalleFormComponent);
  }

  override cell(row: unknown, c: ColumnMeta): string {
    const v = (row as Record<string, unknown>)[c.prop];
    if (this.dinero.has(c.prop) && v !== null && v !== undefined) { return this.pdf.moneda(Number(v)); }
    return super.cell(row, c);
  }

  async imprimirFactura(): Promise<void> {
    if (!this.parent) { return; }
    const id = Number(this.parent.value);
    this.generando = true;
    try {
      await this.pdf.factura(id);
    } catch {
      this.snack.open('No se pudo generar el PDF.', 'Cerrar', { duration: 6000 });
    } finally {
      this.generando = false;
    }
  }
}
