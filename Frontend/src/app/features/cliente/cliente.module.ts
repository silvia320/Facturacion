import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ClienteFormComponent } from './cliente-form.component';
import { ClienteListComponent } from './cliente-list.component';
import { ClientesRoutingModule } from './cliente-routing.module';

@NgModule({
  declarations: [ClienteListComponent, ClienteFormComponent],
  imports: [SharedModule, ClientesRoutingModule]
})
export class ClientesModule {}