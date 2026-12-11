import { Injectable } from '@angular/core';
import { TipoIdentificacion } from '../../../types/tipo-identificacion';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class TipoIdentificacionApiBase extends BaseApiService<TipoIdentificacion, number> {
  constructor() {
    super('tipo-identificacion');
  }
}