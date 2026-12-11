import { Injectable } from '@angular/core';
import { Factura } from '../../../types/factura';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class FacturaApiBase extends BaseApiService<Factura, number> {
  constructor() {
    super('factura');
  }
}