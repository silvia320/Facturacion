import { Injectable } from '@angular/core';
import { FormaPago } from '../../../types/forma-pago';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class FormaPagoApiBase extends BaseApiService<FormaPago, number> {
  constructor() {
    super('forma-pago');
  }
}