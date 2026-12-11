import { Routes } from '@angular/router';

export const IMPUESTO_CHILD_ROUTES: Routes = [
  { path: ':parentId/producto', data: { fk: 'ImpuestoId' }, loadChildren: () => import('../producto/producto.module').then(m => m.ProductosModule) },
  { path: ':parentId/factura-detalle', data: { fk: 'ImpuestoId' }, loadChildren: () => import('../factura-detalle/factura-detalle.module').then(m => m.FacturaDetallesModule) },
];