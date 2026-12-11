import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormaPagoListComponent } from './forma-pago-list.component';
import { FORMA_PAGO_CHILD_ROUTES } from './forma-pago.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: FormaPagoListComponent },
  ...FORMA_PAGO_CHILD_ROUTES,
 ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormaPagosRoutingModule {}