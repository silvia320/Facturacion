import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FacturaEditorComponent } from './factura-editor.component';
import { FacturaFormComponent } from './factura-form.component';
import { FacturaListComponent } from './factura-list.component';
import { FacturasRoutingModule } from './factura-routing.module';

@NgModule({
  declarations: [FacturaListComponent, FacturaFormComponent, FacturaEditorComponent],
  imports: [SharedModule, FacturasRoutingModule]
})
export class FacturasModule {}
