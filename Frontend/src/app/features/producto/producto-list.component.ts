import { Component, inject } from '@angular/core';
import { Producto } from '../../../types/producto';
import { ProductoService } from '../../services/producto.service';
import { CrudListBase } from '../../shared/crud/crud-list.base';
import { ProductoFormComponent } from './producto-form.component';
import { PRODUCTO_META } from './producto.meta';

@Component({
  selector: 'app-producto-list',
  templateUrl: './producto-list.component.html',
  standalone: false
})
export class ProductoListComponent extends CrudListBase<Producto> {
  constructor() {
    super(inject(ProductoService), PRODUCTO_META, ProductoFormComponent);
  }
}