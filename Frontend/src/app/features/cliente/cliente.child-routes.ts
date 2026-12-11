import { Routes } from '@angular/router';

export const CLIENTE_CHILD_ROUTES: Routes = [
  { path: ':parentId/factura', data: { fk: 'ClienteId' }, loadChildren: () => import('../factura/factura.module').then(m => m.FacturasModule) },
];