import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FacturaDetalleFormComponent } from './factura-detalle-form.component';
import { FacturaDetalleListComponent } from './factura-detalle-list.component';
import { FacturaDetallesRoutingModule } from './factura-detalle-routing.module';

@NgModule({
  declarations: [FacturaDetalleListComponent, FacturaDetalleFormComponent],
  imports: [SharedModule, FacturaDetallesRoutingModule]
})
export class FacturaDetallesModule {}