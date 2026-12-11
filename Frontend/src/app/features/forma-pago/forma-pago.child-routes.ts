import { Routes } from '@angular/router';

export const FORMA_PAGO_CHILD_ROUTES: Routes = [
  { path: ':parentId/factura', data: { fk: 'FormaPagoId' }, loadChildren: () => import('../factura/factura.module').then(m => m.FacturasModule) },
];