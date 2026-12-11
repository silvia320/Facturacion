import { Component, inject } from '@angular/core';
import { FormaPago } from '../../../types/forma-pago';
import { FormaPagoService } from '../../services/forma-pago.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { FormaPagoFormComponent } from './forma-pago-form.component';
import { FORMA_PAGO_META } from './forma-pago.meta';

@Component({
  selector: 'app-forma-pago-list',
  templateUrl: './forma-pago-list.component.html',
  standalone: false
})
export class FormaPagoListComponent extends CrudListBase<FormaPago> {
  constructor() {
    super(inject(FormaPagoService), FORMA_PAGO_META, FormaPagoFormComponent);
  }
}