import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Cliente } from '../../../types/cliente';
import { ClienteService } from '../../services/cliente.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { CLIENTE_META } from './cliente.meta';

@Component({
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.component.html',
  standalone: false
})
export class ClienteFormComponent extends CrudFormBase<Cliente> {
  form = new FormGroup({
    TipoIdentificacionId: new FormControl<number | null>(null, [Validators.required]),
    Identificacion: new FormControl<string | null>('', [Validators.required, Validators.maxLength(20)]),
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(150)]),
    Email: new FormControl<string | null>('', [Validators.maxLength(120), Validators.email]),
    Telefono: new FormControl<string | null>('', [Validators.maxLength(30)]),
    Direccion: new FormControl<string | null>('', [Validators.maxLength(250)]),
    Activo: new FormControl<boolean>(true, { nonNullable: true }),
  });

  constructor() {
    super(inject(ClienteService), CLIENTE_META);
  }
}