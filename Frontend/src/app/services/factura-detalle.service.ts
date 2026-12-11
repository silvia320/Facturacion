import { Injectable } from '@angular/core';
import { FacturaDetalleApiBase } from './generated/factura-detalle.api.base';

@Injectable({ providedIn: 'root' })
export class FacturaDetalleService extends FacturaDetalleApiBase {}