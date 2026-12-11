import { Routes } from '@angular/router';

export const FACTURA_CHILD_ROUTES: Routes = [
  { path: ':parentId/factura-detalle', data: { fk: 'FacturaId' }, loadChildren: () => import('../factura-detalle/factura-detalle.module').then(m => m.FacturaDetallesModule) },
];