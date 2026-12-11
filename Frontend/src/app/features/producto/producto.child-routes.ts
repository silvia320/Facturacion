import { Routes } from '@angular/router';

export const PRODUCTO_CHILD_ROUTES: Routes = [
  { path: ':parentId/factura-detalle', data: { fk: 'ProductoId' }, loadChildren: () => import('../factura-detalle/factura-detalle.module').then(m => m.FacturaDetallesModule) },
];