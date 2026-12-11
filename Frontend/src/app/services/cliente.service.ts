import { Injectable } from '@angular/core';
import { ClienteApiBase } from './generated/cliente.api.base';

@Injectable({ providedIn: 'root' })
export class ClienteService extends ClienteApiBase {}