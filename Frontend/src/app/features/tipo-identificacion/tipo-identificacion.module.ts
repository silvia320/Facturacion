import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { TipoIdentificacionFormComponent } from './tipo-identificacion-form.component';
import { TipoIdentificacionListComponent } from './tipo-identificacion-list.component';
import { TipoIdentificacionsRoutingModule } from './tipo-identificacion-routing.module';

@NgModule({
  declarations: [TipoIdentificacionListComponent, TipoIdentificacionFormComponent],
  imports: [SharedModule, TipoIdentificacionsRoutingModule]
})
export class TipoIdentificacionsModule {}