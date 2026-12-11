import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FacturaEditorComponent } from './factura-editor.component';
import { FacturaListComponent } from './factura-list.component';
import { FACTURA_CHILD_ROUTES } from './factura.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: FacturaListComponent },
  { path: 'nueva', component: FacturaEditorComponent },
  { path: ':id/editar', component: FacturaEditorComponent },
  ...FACTURA_CHILD_ROUTES,
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FacturasRoutingModule {}
