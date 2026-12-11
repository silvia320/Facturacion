import { Component, inject } from '@angular/core';
import { Factura } from '../../../types/factura';
import { FacturaPdfService } from '../../services/factura-pdf.service';
import { FacturaService } from '../../services/factura.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { ColumnMeta } from '../../shared/crud/entity-meta';
import { FacturaFormComponent } from './factura-form.component';
import { FACTURA_META } from './factura.meta';

@Component({
  selector: 'app-factura-list',
  templateUrl: './factura-list.component.html',
  standalone: false
})
export class FacturaListComponent extends CrudListBase<Factura> {
  private readonly pdf = inject(FacturaPdfService);
  private readonly dinero = new Set(['Subtotal', 'Descuento', 'Impuestos', 'Total']);
  generando = false;

  constructor() {
    super(inject(FacturaService), FACTURA_META, FacturaFormComponent);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.displayedColumns = this.displayedColumns.filter(c => c !== 'Observaciones');
    this.dataSource.filterPredicate = (f, texto) =>
      [f.Numero, f.Estado, f.FechaEmision, this.etiqueta('cliente', f.ClienteId), this.etiqueta('forma-pago', f.FormaPagoId)]
        .join(' ')
        .toLowerCase()
        .includes(texto);
  }

  override openForm(item?: Factura): void {
    const destino = item?.Id ? ['/factura', item.Id, 'editar'] : ['/factura', 'nueva'];
    this.router.navigate(destino);
  }

  override cell(row: unknown, c: ColumnMeta): string {
    const v = (row as Record<string, unknown>)[c.prop];
    if (this.dinero.has(c.prop) && v !== null && v !== undefined) { return this.pdf.moneda(Number(v)); }
    return super.cell(row, c);
  }

  async imprimir(row: Factura): Promise<void> {
    const id = row.Id;
    if (id) { await this.generar(() => this.pdf.factura(id)); }
  }

  async reporte(): Promise<void> {
    const filas = this.dataSource.filteredData.map(factura => ({
      factura,
      cliente: this.etiqueta('cliente', factura.ClienteId),
      formaPago: this.etiqueta('forma-pago', factura.FormaPagoId)
    }));
    await this.generar(async () => this.pdf.listado(filas, this.dataSource.filter));
  }

  private etiqueta(ruta: string, id: number): string {
    return this.options[ruta]?.find(o => String(o.Id) === String(id))?.Label ?? String(id);
  }

  private async generar(accion: () => Promise<void>): Promise<void> {
    this.generando = true;
    try {
      await accion();
    } catch {
      this.snack.open('No se pudo generar el PDF.', 'Cerrar', { duration: 6000 });
    } finally {
      this.generando = false;
    }
  }
}
