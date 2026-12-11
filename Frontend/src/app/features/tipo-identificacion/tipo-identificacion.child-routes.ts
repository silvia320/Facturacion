import { Routes } from '@angular/router';

export const TIPO_IDENTIFICACION_CHILD_ROUTES: Routes = [
  { path: ':parentId/cliente', data: { fk: 'TipoIdentificacionId' }, loadChildren: () => import('../cliente/cliente.module').then(m => m.ClientesModule) },
];