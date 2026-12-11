import { Injectable } from '@angular/core';
import { FacturaDetalle } from '../../../types/factura-detalle';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class FacturaDetalleApiBase extends BaseApiService<FacturaDetalle, number> {
  constructor() {
    super('factura-detalle');
  }
}