import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductoListComponent } from './producto-list.component';
import { PRODUCTO_CHILD_ROUTES } from './producto.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: ProductoListComponent },
  ...PRODUCTO_CHILD_ROUTES,
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductosRoutingModule {}