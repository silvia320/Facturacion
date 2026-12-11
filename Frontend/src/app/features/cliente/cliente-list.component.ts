import { Component, inject } from '@angular/core';
import { Cliente } from '../../../types/cliente';
import { ClienteService } from '../../services/cliente.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { ClienteFormComponent } from './cliente-form.component';
import { CLIENTE_META } from './cliente.meta';

@Component({
  selector: 'app-cliente-list',
  templateUrl: './cliente-list.component.html',
  standalone: false
})
export class ClienteListComponent extends CrudListBase<Cliente> {
  constructor() {
    super(inject(ClienteService), CLIENTE_META, ClienteFormComponent);
  }
}