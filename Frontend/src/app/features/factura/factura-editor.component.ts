import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnDestroy, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, firstValueFrom, forkJoin, merge } from 'rxjs';
import { Cliente } from '../../../types/cliente';
import { Factura } from '../../../types/factura';
import { FacturaDetalle } from '../../../types/factura-detalle';
import { Impuesto } from '../../../types/impuesto';
import { LookupItem } from '../../../types/lookup-item';
import { Producto } from '../../../types/producto';
import { TipoIdentificacion } from '../../../types/tipo-identificacion';
import { ClienteService } from '../../services/cliente.service';
import { FacturaDetalleService } from '../../services/factura-detalle.service';
import { FacturaService } from '../../services/factura.service';
import { ImpuestoService } from '../../services/impuesto.service';
import { LookupService } from '../../services/lookup.service';
import { DatosFactura, construirFactura, moneda } from '../../services/pdf/factura-pdf.builder';
import { ProductoService } from '../../services/producto.service';
import { TipoIdentificacionService } from '../../services/tipo-identificacion.service';
import { errorMessage, formatDate } from '../../shared/crud/form-utils';

const redondear = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

const fechaLocal = (s: string): Date => {
  const [y, m, d] = s.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
};

function crearLinea(d?: FacturaDetalle) {
  return new FormGroup({
    Id: new FormControl<number | null>(d?.Id ?? null),
    ProductoId: new FormControl<number | null>(d?.ProductoId ?? null, [Validators.required]),
    Descripcion: new FormControl<string>(d?.Descripcion ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(250)] }),
    Cantidad: new FormControl<number | null>(d?.Cantidad ?? 1, [Validators.required, Validators.min(0.01)]),
    PrecioUnitario: new FormControl<number | null>(d?.PrecioUnitario ?? null, [Validators.required, Validators.min(0)]),
    Descuento: new FormControl<number | null>(d?.Descuento ?? 0, [Validators.min(0)]),
    ImpuestoId: new FormControl<number | null>(d?.ImpuestoId ?? null, [Validators.required]),
    PorcentajeImpuesto: new FormControl<number | null>(d?.PorcentajeImpuesto ?? 0),
  });
}

type LineaGroup = ReturnType<typeof crearLinea>;

interface LineaValor {
  Cantidad: number | null;
  PrecioUnitario: number | null;
  Descuento: number | null;
  PorcentajeImpuesto: number | null;
}

@Component({
  selector: 'app-factura-editor',
  templateUrl: './factura-editor.component.html',
  styles: [`
    .barra { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .barra h2 { margin: 0; }
    .tarjeta { background: #fff; padding: 16px; margin-bottom: 16px; border-radius: 4px; }
    .tarjeta h3 { margin: 0 0 12px; font-size: 16px; font-weight: 500; }
    .cabecera { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 16px; }
    .cabecera .ancho2 { grid-column: span 2; }
    .cabecera .ancho4 { grid-column: 1 / -1; }
    .cabecera mat-form-field { width: 100%; }
    .tabla-scroll { overflow-x: auto; }
    table.lineas { width: 100%; min-width: 980px; border-collapse: collapse; }
    table.lineas th { text-align: left; font-size: 12px; font-weight: 500; color: #666; padding: 4px 6px; }
    table.lineas td { padding: 4px 6px; vertical-align: top; }
    table.lineas mat-form-field { width: 100%; }
    table.lineas .num { width: 100px; }
    table.lineas .imp { width: 140px; }
    table.lineas .prod { width: 220px; }
    table.lineas .total { text-align: right; padding-top: 18px; white-space: nowrap; font-weight: 500; }
    table.lineas .acc { width: 48px; }
    .totales { display: flex; justify-content: flex-end; gap: 28px; padding-top: 12px; border-top: 1px solid #e0e0e0; margin-top: 8px; }
    .totales div { display: flex; flex-direction: column; align-items: flex-end; font-size: 12px; color: #666; }
    .totales strong { font-size: 16px; color: #222; }
    .visor { width: 100%; height: 85vh; border: 1px solid #ddd; background: #f3f3f3; }
    .visor-vacio { height: 200px; display: flex; align-items: center; justify-content: center; color: #777; background: #f3f3f3; text-align: center; padding: 16px; }
    .acciones-visor { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    @media (max-width: 900px) { .cabecera { grid-template-columns: 1fr 1fr; } }
  `],
  standalone: false
})
export class FacturaEditorComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snack = inject(MatSnackBar);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);
  private readonly facturas = inject(FacturaService);
  private readonly detalles = inject(FacturaDetalleService);
  private readonly clientesApi = inject(ClienteService);
  private readonly productosApi = inject(ProductoService);
  private readonly impuestosApi = inject(ImpuestoService);
  private readonly tiposApi = inject(TipoIdentificacionService);
  private readonly lookups = inject(LookupService);

  readonly moneda = moneda;
  readonly estados = ['BORRADOR', 'EMITIDA', 'PAGADA', 'ANULADA'];

  clientes: Cliente[] = [];
  productos: Producto[] = [];
  impuestos: Impuesto[] = [];
  tipos: TipoIdentificacion[] = [];
  pagos: LookupItem[] = [];

  facturaId: number | null = null;
  cargando = true;
  guardando = false;
  vistaUrl: SafeResourceUrl | null = null;
  vistaMensaje = '';

  private originales: number[] = [];
  private blobUrl: string | null = null;

  readonly cabecera = new FormGroup({
    Numero: new FormControl<string | null>('', [Validators.required, Validators.maxLength(20)]),
    Estado: new FormControl<string | null>('BORRADOR', [Validators.required]),
    FechaEmision: new FormControl<Date | null>(new Date(), [Validators.required]),
    FechaVencimiento: new FormControl<Date | null>(null),
    ClienteId: new FormControl<number | null>(null, [Validators.required]),
    FormaPagoId: new FormControl<number | null>(null, [Validators.required]),
    Observaciones: new FormControl<string | null>(''),
  });

  readonly lineas = new FormArray<LineaGroup>([]);

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');
    try {
      const [clientes, productos, impuestos, tipos, pagos] = await firstValueFrom(
        forkJoin([
          this.clientesApi.list(),
          this.productosApi.list(),
          this.impuestosApi.list(),
          this.tiposApi.list(),
          this.lookups.get('forma-pago')
        ])
      );
      this.clientes = clientes;
      this.productos = productos;
      this.impuestos = impuestos;
      this.tipos = tipos;
      this.pagos = pagos;
      if (id) { await this.cargar(Number(id)); } else { this.agregar(); }
    } catch (e) {
      this.avisar(this.mensajeError(e));
    } finally {
      this.cargando = false;
    }

    merge(this.cabecera.valueChanges, this.lineas.valueChanges)
      .pipe(debounceTime(500), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.actualizarVista());
    this.actualizarVista();
  }

  ngOnDestroy(): void {
    this.liberarVista();
  }

  agregar(d?: FacturaDetalle): void {
    const g = crearLinea(d);
    g.controls.ProductoId.valueChanges.subscribe(id => this.alElegirProducto(g, id));
    g.controls.ImpuestoId.valueChanges.subscribe(id => this.alElegirImpuesto(g, id));
    this.lineas.push(g);
  }

  quitar(i: number): void {
    this.lineas.removeAt(i);
  }

  calcular(l: LineaValor): { bruto: number; descuento: number; subtotal: number; impuesto: number; total: number } {
    const bruto = redondear((l.Cantidad ?? 0) * (l.PrecioUnitario ?? 0));
    const descuento = l.Descuento ?? 0;
    const subtotal = redondear(bruto - descuento);
    const impuesto = redondear((subtotal * (l.PorcentajeImpuesto ?? 0)) / 100);
    return { bruto, descuento, subtotal, impuesto, total: redondear(subtotal + impuesto) };
  }

  totalLinea(g: LineaGroup): number {
    return this.calcular(g.getRawValue()).total;
  }

  get totales(): { subtotal: number; descuento: number; impuestos: number; total: number } {
    const filas = this.lineas.controls.map(g => this.calcular(g.getRawValue()));
    const suma = (f: (x: ReturnType<FacturaEditorComponent['calcular']>) => number): number =>
      redondear(filas.reduce((a, x) => a + f(x), 0));
    return {
      subtotal: suma(x => x.bruto),
      descuento: suma(x => x.descuento),
      impuestos: suma(x => x.impuesto),
      total: suma(x => x.total)
    };
  }

  volver(): void {
    this.router.navigate(['/factura']);
  }

  descargar(): void {
    const datos = this.datosVista();
    if (!datos) {
      this.avisar('Elige un cliente y agrega al menos una linea con producto.');
      return;
    }
    construirFactura(datos).save(`Factura-${datos.factura.Numero.replace(/[^\w.-]+/g, '_')}.pdf`);
  }

  actualizarVista(): void {
    const datos = this.datosVista();
    if (!datos) {
      this.liberarVista();
      this.vistaMensaje = 'Elige un cliente y agrega al menos una linea con producto para ver la factura.';
      return;
    }
    const url = URL.createObjectURL(construirFactura(datos).output('blob'));
    this.liberarVista();
    this.blobUrl = url;
    this.vistaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.vistaMensaje = '';
  }

  async guardar(): Promise<void> {
    this.cabecera.markAllAsTouched();
    this.lineas.markAllAsTouched();
    if (this.cabecera.invalid || this.lineas.invalid) {
      this.avisar('Revisa los campos marcados en rojo.');
      return;
    }
    if (!this.lineas.length) {
      this.avisar('Agrega al menos una linea.');
      return;
    }

    this.guardando = true;
    let creada: number | null = null;
    let destino: number | null = null;
    try {
      if (this.facturaId === null) {
        const f = await firstValueFrom(this.facturas.create(this.cuerpoCabecera()));
        creada = f.Id as number;
        for (const g of this.lineas.controls) {
          await firstValueFrom(this.detalles.create(this.cuerpoLinea(g, creada)));
        }
        destino = creada;
        creada = null;
      } else {
        const id = this.facturaId;
        await firstValueFrom(this.facturas.update(id, { ...this.cuerpoCabecera(), Id: id }));
        const vigentes = new Set(this.lineas.controls.map(g => g.getRawValue().Id).filter((x): x is number => x !== null));
        for (const borrada of this.originales.filter(x => !vigentes.has(x))) {
          await firstValueFrom(this.detalles.delete(borrada));
        }
        for (const g of this.lineas.controls) {
          const cuerpo = this.cuerpoLinea(g, id);
          if (cuerpo.Id) { await firstValueFrom(this.detalles.update(cuerpo.Id, cuerpo)); }
          else { await firstValueFrom(this.detalles.create(cuerpo)); }
        }
        await this.cargar(id);
        this.avisar('Cambios guardados.');
        this.actualizarVista();
      }
    } catch (e) {
      if (creada !== null) {
        try { await firstValueFrom(this.facturas.delete(creada)); } catch { }
      }
      this.avisar(this.mensajeError(e));
    } finally {
      this.guardando = false;
    }

    if (destino !== null) {
      this.avisar('Factura guardada.');
      await this.router.navigate(['/factura', destino, 'editar'], { replaceUrl: true });
    }
  }

  private async cargar(id: number): Promise<void> {
    const [f, detalles] = await firstValueFrom(forkJoin([this.facturas.get(id), this.detalles.list({ FacturaId: id })]));
    this.facturaId = id;
    this.cabecera.patchValue({
      Numero: f.Numero,
      Estado: f.Estado ?? 'BORRADOR',
      FechaEmision: f.FechaEmision ? fechaLocal(f.FechaEmision) : null,
      FechaVencimiento: f.FechaVencimiento ? fechaLocal(f.FechaVencimiento) : null,
      ClienteId: f.ClienteId,
      FormaPagoId: f.FormaPagoId,
      Observaciones: f.Observaciones ?? ''
    }, { emitEvent: false });
    this.lineas.clear({ emitEvent: false });
    detalles.forEach(d => this.agregar(d));
    this.originales = detalles.map(d => d.Id as number);
  }

  private alElegirProducto(g: LineaGroup, id: number | null): void {
    const p = this.productos.find(x => x.Id === id);
    if (!p) { return; }
    g.patchValue({ Descripcion: p.Nombre, PrecioUnitario: p.PrecioUnitario, ImpuestoId: p.ImpuestoId });
  }

  private alElegirImpuesto(g: LineaGroup, id: number | null): void {
    const i = this.impuestos.find(x => x.Id === id);
    if (i) { g.patchValue({ PorcentajeImpuesto: i.Porcentaje }); }
  }

  private cuerpoCabecera(): Factura {
    const v = this.cabecera.getRawValue();
    return {
      Numero: (v.Numero ?? '').trim(),
      FechaEmision: formatDate(v.FechaEmision as Date),
      FechaVencimiento: v.FechaVencimiento ? formatDate(v.FechaVencimiento) : null,
      ClienteId: v.ClienteId as number,
      FormaPagoId: v.FormaPagoId as number,
      Estado: v.Estado ?? 'BORRADOR',
      Observaciones: v.Observaciones ? v.Observaciones : null
    };
  }

  private cuerpoLinea(g: LineaGroup, facturaId: number): FacturaDetalle {
    const v = g.getRawValue();
    return {
      ...(v.Id ? { Id: v.Id } : {}),
      FacturaId: facturaId,
      ProductoId: v.ProductoId as number,
      Descripcion: v.Descripcion.trim(),
      Cantidad: v.Cantidad as number,
      PrecioUnitario: v.PrecioUnitario as number,
      Descuento: v.Descuento ?? 0,
      ImpuestoId: v.ImpuestoId as number,
      PorcentajeImpuesto: v.PorcentajeImpuesto ?? 0
    };
  }

  private datosVista(): DatosFactura | null {
    const v = this.cabecera.getRawValue();
    const cliente = this.clientes.find(c => c.Id === v.ClienteId);
    const validas = this.lineas.controls.map(g => g.getRawValue()).filter(l => l.ProductoId !== null);
    if (!cliente || !validas.length) { return null; }

    const t = this.totales;
    return {
      factura: {
        Id: this.facturaId ?? undefined,
        Numero: (v.Numero ?? '').trim() || '(sin numero)',
        FechaEmision: v.FechaEmision ? formatDate(v.FechaEmision) : undefined,
        FechaVencimiento: v.FechaVencimiento ? formatDate(v.FechaVencimiento) : null,
        ClienteId: cliente.Id as number,
        FormaPagoId: v.FormaPagoId ?? 0,
        Estado: v.Estado ?? 'BORRADOR',
        Subtotal: redondear(t.subtotal - t.descuento),
        Descuento: t.descuento,
        Impuestos: t.impuestos,
        Total: t.total,
        Observaciones: v.Observaciones
      },
      cliente,
      tipoIdentificacion: this.tipos.find(x => x.Id === cliente.TipoIdentificacionId)?.Codigo ?? 'ID',
      formaPago: this.pagos.find(p => String(p.Id) === String(v.FormaPagoId))?.Label ?? '',
      lineas: validas.map(l => {
        const c = this.calcular(l);
        return {
          codigo: this.productos.find(p => p.Id === l.ProductoId)?.Codigo ?? '',
          detalle: {
            Id: l.Id ?? undefined,
            FacturaId: this.facturaId ?? 0,
            ProductoId: l.ProductoId as number,
            Descripcion: l.Descripcion,
            Cantidad: l.Cantidad ?? 0,
            PrecioUnitario: l.PrecioUnitario ?? 0,
            Descuento: c.descuento,
            ImpuestoId: l.ImpuestoId ?? 0,
            PorcentajeImpuesto: l.PorcentajeImpuesto ?? 0,
            Subtotal: c.subtotal,
            ValorImpuesto: c.impuesto,
            Total: c.total
          }
        };
      })
    };
  }

  private liberarVista(): void {
    if (this.blobUrl) { URL.revokeObjectURL(this.blobUrl); }
    this.blobUrl = null;
    this.vistaUrl = null;
  }

  private mensajeError(e: unknown): string {
    if (e instanceof HttpErrorResponse) {
      const errores = e.error?.errors as Record<string, string | string[]> | undefined;
      if (errores) { return Object.values(errores).flat().join(' '); }
      return errorMessage(e);
    }
    return 'No se pudo completar la operacion.';
  }

  private avisar(texto: string): void {
    this.snack.open(texto, 'Cerrar', { duration: 6000 });
  }
}
