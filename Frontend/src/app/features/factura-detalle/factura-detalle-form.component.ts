import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FacturaDetalle } from '../../../types/factura-detalle';
import { FacturaDetalleService } from '../../services/factura-detalle.service';
import { FacturaPdfService } from '../../services/factura-pdf.service';
import { ImpuestoService } from '../../services/impuesto.service';
import { ProductoService } from '../../services/producto.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { FACTURA_DETALLE_META } from './factura-detalle.meta';

const redondear = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

@Component({
  selector: 'app-factura-detalle-form',
  templateUrl: './factura-detalle-form.component.html',
  styles: [`
    .resumen { display: flex; gap: 24px; justify-content: flex-end; padding-top: 10px; border-top: 1px solid #e0e0e0; }
    .resumen div { display: flex; flex-direction: column; align-items: flex-end; font-size: 12px; color: #666; }
    .resumen strong { font-size: 15px; color: #222; }
  `],
  standalone: false
})
export class FacturaDetalleFormComponent extends CrudFormBase<FacturaDetalle> implements OnInit {
  private readonly productos = inject(ProductoService);
  private readonly impuestos = inject(ImpuestoService);
  readonly moneda = inject(FacturaPdfService).moneda;

  form = new FormGroup({
    FacturaId: new FormControl<number | null>(null, [Validators.required]),
    ProductoId: new FormControl<number | null>(null, [Validators.required]),
    Descripcion: new FormControl<string | null>('', [Validators.required, Validators.maxLength(250)]),
    Cantidad: new FormControl<number | null>(1, [Validators.required, Validators.min(0.01)]),
    PrecioUnitario: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    Descuento: new FormControl<number | null>(0, [Validators.min(0)]),
    ImpuestoId: new FormControl<number | null>(null, [Validators.required]),
    PorcentajeImpuesto: new FormControl<number | null>(0),
  });

  constructor() {
    super(inject(FacturaDetalleService), FACTURA_DETALLE_META);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.form.controls.ProductoId.valueChanges.subscribe(id => this.alElegirProducto(id));
    this.form.controls.ImpuestoId.valueChanges.subscribe(id => this.alElegirImpuesto(id));
  }

  get calculo(): { subtotal: number; impuesto: number; total: number } {
    const v = this.form.getRawValue();
    const bruto = redondear((v.Cantidad ?? 0) * (v.PrecioUnitario ?? 0));
    const subtotal = redondear(bruto - (v.Descuento ?? 0));
    const impuesto = redondear((subtotal * (v.PorcentajeImpuesto ?? 0)) / 100);
    return { subtotal, impuesto, total: redondear(subtotal + impuesto) };
  }

  private alElegirProducto(id: number | null): void {
    if (id === null) { return; }
    this.productos.get(id).subscribe(p =>
      this.form.patchValue({ Descripcion: p.Nombre, PrecioUnitario: p.PrecioUnitario, ImpuestoId: p.ImpuestoId })
    );
  }

  private alElegirImpuesto(id: number | null): void {
    if (id === null) { return; }
    this.impuestos.get(id).subscribe(i => this.form.patchValue({ PorcentajeImpuesto: i.Porcentaje }));
  }
}
