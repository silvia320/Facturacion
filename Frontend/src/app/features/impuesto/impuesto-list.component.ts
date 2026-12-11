import { Component, inject } from '@angular/core';
import { Impuesto } from '../../../types/impuesto';
import { ImpuestoService } from '../../services/impuesto.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { ImpuestoFormComponent } from './impuesto-form.component';
import { IMPUESTO_META } from './impuesto.meta';

@Component({
  selector: 'app-impuesto-list',
  templateUrl: './impuesto-list.component.html',
  standalone: false
})
export class ImpuestoListComponent extends CrudListBase<Impuesto> {
  constructor() {
    super(inject(ImpuestoService), IMPUESTO_META, ImpuestoFormComponent);
  }
}