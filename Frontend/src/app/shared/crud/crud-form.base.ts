import { HttpErrorResponse } from '@angular/common/http';
import { Directive, OnInit, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { LookupItem } from '../../../types/lookup-item';
import { BaseApiService } from '../../services/base-api.service';
import { LookupService } from '../../services/lookup.service';
import { EntityMeta, FormDialogData } from './entity-meta';
import { applyServerErrors, errorText, toApiValue, toFormValue } from './form-utils';

/**
 * Logica comun de los formularios (dialogo): carga los selects de las llaves foraneas, rellena al editar,
 * fija la FK del padre cuando se crea desde una subtabla, guarda y muestra los errores del servidor.
 * La clase hija solo define el FormGroup (campos y validaciones).
 */
@Directive()
export abstract class CrudFormBase<T extends object> implements OnInit {
  protected readonly ref = inject<MatDialogRef<unknown, boolean>>(MatDialogRef);
  protected readonly data = inject<FormDialogData<T>>(MAT_DIALOG_DATA);
  protected readonly lookups = inject(LookupService);

  abstract form: FormGroup;

  options: Record<string, LookupItem[]> = {};
  readonly isEdit: boolean;
  saving = false;
  serverMessage: string | null = null;
  readonly errorText = errorText;

  protected constructor(
    protected readonly api: BaseApiService<T, any>,
    readonly meta: EntityMeta
  ) {
    this.isEdit = !!this.data.item;
  }

  ngOnInit(): void {
    const routes = [...new Set(this.meta.columns.map(c => c.fkRoute).filter((r): r is string => !!r))];
    if (routes.length) {
      forkJoin(routes.map(r => this.lookups.get(r))).subscribe(all => routes.forEach((r, i) => (this.options[r] = all[i])));
    }
    if (this.data.item) {
      this.form.patchValue(toFormValue(this.meta, this.data.item));
    }
    for (const [prop, value] of Object.entries(this.data.fixed ?? {})) {
      const ctrl = this.form.get(prop);
      if (ctrl) { ctrl.setValue(value); ctrl.disable(); }
    }
    if (this.isEdit) { this.form.get(this.meta.pk)?.disable(); }
  }

  save(): void {
    this.serverMessage = null;
    this.form.markAllAsTouched();
    if (this.form.invalid) { return; }

    const body = toApiValue<T>(this.meta, this.form.getRawValue());
    const id = this.isEdit ? (this.data.item as unknown as Record<string, unknown>)[this.meta.pk] : null;
    if (this.isEdit) { (body as Record<string, unknown>)[this.meta.pk] = id; }

    this.saving = true;
    const request = this.isEdit ? this.api.update(id as any, body) : this.api.create(body);
    request.subscribe({
      next: () => { this.saving = false; this.ref.close(true); },
      error: (e: HttpErrorResponse) => { this.saving = false; this.serverMessage = applyServerErrors(this.form, e); }
    });
  }

  cancel(): void { this.ref.close(false); }
}