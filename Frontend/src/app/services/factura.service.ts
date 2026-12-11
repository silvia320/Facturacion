import { Injectable } from '@angular/core';
import { FacturaApiBase } from './generated/factura.api.base';

@Injectable({ providedIn: 'root' })
export class FacturaService extends FacturaApiBase {}