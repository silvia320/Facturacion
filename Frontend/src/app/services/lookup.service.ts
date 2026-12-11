import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { LookupItem } from '../../types/lookup-item';
import { AppConfigService } from '../config/app-config.service';

@Injectable({ providedIn: 'root' })
export class LookupService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(AppConfigService);
  private readonly cache = new Map<string, Observable<LookupItem[]>>();

  get(route: string): Observable<LookupItem[]> {
    let obs = this.cache.get(route);
    if (!obs) {
      obs = this.http.get<LookupItem[]>(`${this.config.apiUrl}/api/${route}/lookup`).pipe(shareReplay(1));
      this.cache.set(route, obs);
    }
    return obs;
  }

  invalidate(route: string): void { this.cache.delete(route); }
}