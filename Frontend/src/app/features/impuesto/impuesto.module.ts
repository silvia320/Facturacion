import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ImpuestoFormComponent } from './impuesto-form.component';
import { ImpuestoListComponent } from './impuesto-list.component';
import { ImpuestosRoutingModule } from './impuesto-routing.module';

@NgModule({
  declarations: [ImpuestoListComponent, ImpuestoFormComponent],
  imports: [SharedModule, ImpuestosRoutingModule]
})
export class ImpuestosModule {}