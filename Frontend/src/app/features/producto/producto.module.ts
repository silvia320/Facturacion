import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ProductoFormComponent } from './producto-form.component';
import { ProductoListComponent } from './producto-list.component';
import { ProductosRoutingModule } from './producto-routing.module';

@NgModule({
  declarations: [ProductoListComponent, ProductoFormComponent],
  imports: [SharedModule, ProductosRoutingModule]
})
export class ProductosModule {}