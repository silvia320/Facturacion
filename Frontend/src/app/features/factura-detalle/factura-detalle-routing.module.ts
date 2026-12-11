import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FacturaDetalleListComponent } from './factura-detalle-list.component';
import { FACTURA_DETALLE_CHILD_ROUTES } from './factura-detalle.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: FacturaDetalleListComponent },
  ...FACTURA_DETALLE_CHILD_ROUTES,
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FacturaDetallesRoutingModule {}