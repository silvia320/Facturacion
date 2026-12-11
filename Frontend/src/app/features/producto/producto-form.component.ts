import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Producto } from '../../../types/producto';
import { ProductoService } from '../../services/producto.service';
import { CrudFormBase } from '../../shared/crud/crud-form.base';
import { PRODUCTO_META } from './producto.meta';

@Component({
  selector: 'app-producto-form',
  templateUrl: './producto-form.component.html',
  standalone: false
})
export class ProductoFormComponent extends CrudFormBase<Producto> {
  form = new FormGroup({
    Codigo: new FormControl<string | null>('', [Validators.required, Validators.maxLength(30)]),
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(150)]),
    PrecioUnitario: new FormControl<number | null>(null, [Validators.required]),
    ImpuestoId: new FormControl<number | null>(null, [Validators.required]),
    Activo: new FormControl<boolean>(true, { nonNullable: true }),
  });

  constructor() {
    super(inject(ProductoService), PRODUCTO_META);
  }
}