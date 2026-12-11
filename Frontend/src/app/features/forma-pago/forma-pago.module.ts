import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FormaPagoFormComponent } from './forma-pago-form.component';
import { FormaPagoListComponent } from './forma-pago-list.component';
import { FormaPagosRoutingModule } from './forma-pago-routing.module';

@NgModule({
  declarations: [FormaPagoListComponent, FormaPagoFormComponent],
  imports: [SharedModule, FormaPagosRoutingModule]
})
export class FormaPagosModule {}