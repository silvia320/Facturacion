import { Injectable } from '@angular/core';
import { FormaPagoApiBase } from './generated/forma-pago.api.base';

@Injectable({ providedIn: 'root' })
export class FormaPagoService extends FormaPagoApiBase {}