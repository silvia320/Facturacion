import { Injectable } from '@angular/core';
import { Impuesto } from '../../../types/impuesto';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class ImpuestoApiBase extends BaseApiService<Impuesto, number> {
  constructor() {
    super('impuesto');
  }
}