import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Impuesto } from '../../../types/impuesto';
import { ImpuestoService } from '../../services/impuesto.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { IMPUESTO_META } from './impuesto.meta';

@Component({
  selector: 'app-impuesto-form',
  templateUrl: './impuesto-form.component.html',
  standalone: false
})
export class ImpuestoFormComponent extends CrudFormBase<Impuesto> {
  form = new FormGroup({
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(60)]),
    Porcentaje: new FormControl<number | null>(null, [Validators.required]),
  });

  constructor() {
    super(inject(ImpuestoService), IMPUESTO_META);
  }
}