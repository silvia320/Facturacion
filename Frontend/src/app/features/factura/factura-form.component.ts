import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Factura } from '../../../types/factura';
import { FacturaPdfService } from '../../services/factura-pdf.service';
import { FacturaService } from '../../services/factura.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { FACTURA_META } from './factura.meta';

@Component({
  selector: 'app-factura-form',
  templateUrl: './factura-form.component.html',
  styles: [`
    .resumen { display: flex; gap: 24px; justify-content: flex-end; padding-top: 10px; border-top: 1px solid #e0e0e0; }
    .resumen div { display: flex; flex-direction: column; align-items: flex-end; font-size: 12px; color: #666; }
    .resumen strong { font-size: 15px; color: #222; }
  `],
  standalone: false
})
export class FacturaFormComponent extends CrudFormBase<Factura> {
  private readonly pdf = inject(FacturaPdfService);
  readonly moneda = this.pdf.moneda;
  readonly estados = ['BORRADOR', 'EMITIDA', 'PAGADA', 'ANULADA'];
  generando = false;

  form = new FormGroup({
    Numero: new FormControl<string | null>('', [Validators.required, Validators.maxLength(20)]),
    FechaEmision: new FormControl<Date | null>(new Date(), [Validators.required]),
    FechaVencimiento: new FormControl<Date | null>(null),
    ClienteId: new FormControl<number | null>(null, [Validators.required]),
    FormaPagoId: new FormControl<number | null>(null, [Validators.required]),
    Estado: new FormControl<string | null>('BORRADOR', [Validators.required]),
    Observaciones: new FormControl<string | null>(''),
  });

  constructor() {
    super(inject(FacturaService), FACTURA_META);
  }

  get item(): Factura | null { return this.data.item; }

  async imprimir(): Promise<void> {
    const id = this.item?.Id;
    if (!id) { return; }
    this.generando = true;
    this.serverMessage = null;
    try {
      await this.pdf.factura(id);
    } catch {
      this.serverMessage = 'No se pudo generar el PDF.';
    } finally {
      this.generando = false;
    }
  }
}
