import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AppConfig } from './app-config.model';

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private config: AppConfig = { apiUrl: environment.apiUrl, appName: environment.appName };

  get apiUrl(): string { return this.config.apiUrl.replace(/\/+$/, ''); }
  get appName(): string { return this.config.appName; }

  async load(): Promise<void> {
    try {
      const res = await fetch('assets/config.json', { cache: 'no-store' });
      if (res.ok) {
        this.config = { ...this.config, ...(await res.json()) };
      }
    } catch {
     
    }
  }
}