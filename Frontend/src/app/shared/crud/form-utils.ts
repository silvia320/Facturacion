import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormGroup } from '@angular/forms';
import { EntityMeta } from './entity-meta';

const pad = (n: number): string => String(n).padStart(2, '0');
export const formatDate = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** API -> formulario (fechas string a Date, datetime/time recortados para los inputs). */
export function toFormValue<T extends object>(meta: EntityMeta, item: T): Record<string, unknown> {
  const src = item as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const c of meta.columns) {
    const v = src[c.prop];
    if (v === undefined) { continue; }
    if (v === null) { out[c.prop] = c.kind === 'bool' ? false : (c.input === 'text' || c.input === 'textarea' || c.input === 'email' ? '' : null); continue; }
    switch (c.kind) {
      case 'date': {
        const [y, m, d] = String(v).slice(0, 10).split('-').map(Number);
        out[c.prop] = new Date(y, m - 1, d);
        break;
      }
      case 'datetime': out[c.prop] = String(v).slice(0, 16); break;
      case 'time': out[c.prop] = String(v).slice(0, 5); break;
      default: out[c.prop] = v;
    }
  }
  return out;
}

/** formulario -> API (vacios a null, Date a yyyy-MM-dd, numeros reales). */
export function toApiValue<T>(meta: EntityMeta, raw: Record<string, unknown>): T {
  const out: Record<string, unknown> = {};
  for (const c of meta.columns) {
    if (!(c.prop in raw)) { continue; }
    let v = raw[c.prop];
    if (v === '' || v === undefined) { v = null; }
    if (v !== null) {
      switch (c.kind) {
        case 'date': v = v instanceof Date ? formatDate(v) : v; break;
        case 'datetime': v = typeof v === 'string' && v.length === 16 ? v + ':00' : v; break;
        case 'time': v = typeof v === 'string' && v.length === 5 ? v + ':00' : v; break;
        case 'int': case 'long': case 'decimal': case 'double': v = Number(v); break;
      }
    }
    out[c.prop] = v;
  }
  return out as T;
}

/** Texto para <mat-error>. */
export function errorText(ctrl: AbstractControl): string {
  if (ctrl.hasError('server')) { return String(ctrl.getError('server')); }
  if (ctrl.hasError('required')) { return 'Campo obligatorio'; }
  if (ctrl.hasError('maxlength')) { return `Maximo ${ctrl.getError('maxlength').requiredLength} caracteres`; }
  if (ctrl.hasError('email')) { return 'Correo no valido'; }
  return 'Valor no valido';
}

/** Mensaje legible de un error HTTP (409/404/red...). */
export function errorMessage(err: HttpErrorResponse): string {
  if (err.status === 0) { return 'No hay conexion con el servidor.'; }
  return err.error?.message ?? err.error?.title ?? `Error ${err.status}`;
}

/** Pone los errores de validacion del servidor ({errors:{Campo:"msg"}}) en cada control. Devuelve el mensaje general, si hay. */
export function applyServerErrors(form: FormGroup, err: HttpErrorResponse): string | null {
  const errors = err.error?.errors as Record<string, string | string[]> | undefined;
  if (!errors) { return errorMessage(err); }
  const general: string[] = [];
  for (const [key, value] of Object.entries(errors)) {
    const msg = Array.isArray(value) ? value.join(' ') : value;
    const ctrl = form.get(key.replace(/^\$\./, ''));
    if (ctrl) { ctrl.setErrors({ server: msg }); } else { general.push(msg); }
  }
  form.markAllAsTouched();
  return general.length ? general.join(' ') : null;
}