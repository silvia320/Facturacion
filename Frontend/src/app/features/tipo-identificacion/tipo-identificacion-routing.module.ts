import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TipoIdentificacionListComponent } from './tipo-identificacion-list.component';
import { TIPO_IDENTIFICACION_CHILD_ROUTES } from './tipo-identificacion.child-routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: TipoIdentificacionListComponent },
  ...TIPO_IDENTIFICACION_CHILD_ROUTES,
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TipoIdentificacionsRoutingModule {}