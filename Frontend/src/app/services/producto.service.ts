import { Injectable } from '@angular/core';
import { ProductoApiBase } from './generated/producto.api.base';

@Injectable({ providedIn: 'root' })
export class ProductoService extends ProductoApiBase {}