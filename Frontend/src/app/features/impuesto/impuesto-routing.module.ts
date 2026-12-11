import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ImpuestoListComponent } from './impuesto-list.component';
import { IMPUESTO_CHILD_ROUTES } from './impuesto.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: ImpuestoListComponent },
  ...IMPUESTO_CHILD_ROUTES,
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ImpuestosRoutingModule {}