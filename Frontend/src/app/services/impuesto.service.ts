import { Injectable } from '@angular/core';
import { ImpuestoApiBase } from './generated/impuesto.api.base';

@Injectable({ providedIn: 'root' })
export class ImpuestoService extends ImpuestoApiBase {}