import { Component, inject } from '@angular/core';
import { TipoIdentificacion } from '../../../types/tipo-identificacion';
import { TipoIdentificacionService } from '../../services/tipo-identificacion.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { TipoIdentificacionFormComponent } from './tipo-identificacion-form.component';
import { TIPO_IDENTIFICACION_META } from './tipo-identificacion.meta';

@Component({
  selector: 'app-tipo-identificacion-list',
  templateUrl: './tipo-identificacion-list.component.html',
  standalone: false
})
export class TipoIdentificacionListComponent extends CrudListBase<TipoIdentificacion> {
  constructor() {
    super(inject(TipoIdentificacionService), TIPO_IDENTIFICACION_META, TipoIdentificacionFormComponent);
  }
}