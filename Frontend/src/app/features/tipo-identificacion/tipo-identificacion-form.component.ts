import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TipoIdentificacion } from '../../../types/tipo-identificacion';
import { TipoIdentificacionService } from '../../services/tipo-identificacion.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { TIPO_IDENTIFICACION_META } from './tipo-identificacion.meta';

@Component({
  selector: 'app-tipo-identificacion-form',
  templateUrl: './tipo-identificacion-form.component.html',
  standalone: false
})
export class TipoIdentificacionFormComponent extends CrudFormBase<TipoIdentificacion> {
  form = new FormGroup({
    Codigo: new FormControl<string | null>('', [Validators.required, Validators.maxLength(10)]),
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(80)]),
  });

  constructor() {
    super(inject(TipoIdentificacionService), TIPO_IDENTIFICACION_META);
  }
}