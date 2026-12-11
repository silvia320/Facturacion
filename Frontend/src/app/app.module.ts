import { HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AppConfigService } from './config/app-config.service';
import { CoreModule } from './core/core.module';
import { AppLayoutModule } from './layout/layout.module';

export function initConfig(config: AppConfigService) {
  return () => config.load();
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, HttpClientModule, CoreModule, AppLayoutModule, AppRoutingModule],
  providers: [
    { provide: APP_INITIALIZER, useFactory: initConfig, deps: [AppConfigService], multi: true },
    { provide: MAT_DATE_LOCALE, useValue: 'es-EC' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}