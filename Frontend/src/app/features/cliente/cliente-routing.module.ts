import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClienteListComponent } from './cliente-list.component';
import { CLIENTE_CHILD_ROUTES } from './cliente.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: ClienteListComponent },
  ...CLIENTE_CHILD_ROUTES,
 ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClientesRoutingModule {}