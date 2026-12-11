import { Injectable } from '@angular/core';
import { Cliente } from '../../../types/cliente';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class ClienteApiBase extends BaseApiService<Cliente, number> {
  constructor() {
    super('cliente');
  }
}