import { Routes } from '@angular/router';

export const FEATURE_ROUTES: Routes = [
  { path: 'tipo-identificacion', loadChildren: () => import('./tipo-identificacion/tipo-identificacion.module').then(m => m.TipoIdentificacionsModule) },
  { path: 'cliente', loadChildren: () => import('./cliente/cliente.module').then(m => m.ClientesModule) },
  { path: 'impuesto', loadChildren: () => import('./impuesto/impuesto.module').then(m => m.ImpuestosModule) },
  { path: 'producto', loadChildren: () => import('./producto/producto.module').then(m => m.ProductosModule) },
  { path: 'forma-pago', loadChildren: () => import('./forma-pago/forma-pago.module').then(m => m.FormaPagosModule) },
  { path: 'factura', loadChildren: () => import('./factura/factura.module').then(m => m.FacturasModule) },
  { path: 'factura-detalle', loadChildren: () => import('./factura-detalle/factura-detalle.module').then(m => m.FacturaDetallesModule) },
];