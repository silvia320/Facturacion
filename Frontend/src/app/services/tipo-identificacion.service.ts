import { Injectable } from '@angular/core';
import { TipoIdentificacionApiBase } from './generated/tipo-identificacion.api.base';

@Injectable({ providedIn: 'root' })
export class TipoIdentificacionService extends TipoIdentificacionApiBase {}