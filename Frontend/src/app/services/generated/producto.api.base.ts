import { Injectable } from '@angular/core';
import { Producto } from '../../../types/producto';
import { BaseApiService } from '../base-api.service';

@Injectable()
export class ProductoApiBase extends BaseApiService<Producto, number> {
  constructor() {
    super('producto');
  }
}