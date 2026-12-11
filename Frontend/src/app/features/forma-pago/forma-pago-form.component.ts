import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FormaPago } from '../../../types/forma-pago';
import { FormaPagoService } from '../../services/forma-pago.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { FORMA_PAGO_META } from './forma-pago.meta';

@Component({
  selector: 'app-forma-pago-form',
  templateUrl: './forma-pago-form.component.html',
  standalone: false
})
export class FormaPagoFormComponent extends CrudFormBase<FormaPago> {
  form = new FormGroup({
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(60)]),
  });

  constructor() {
    super(inject(FormaPagoService), FORMA_PAGO_META);
  }
}