import { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AppConfigService } from '../config/app-config.service';

export type ApiFilter = Record<string, string | number | boolean | null | undefined>;

/**
 * Capa de consumo de servicios: CRUD generico contra /api/<resource>.
 * Cada tabla tiene su servicio (services/<tabla>.service.ts) que hereda de esta clase.
 */
export abstract class BaseApiService<T, K extends string | number = number> {
  protected readonly http = inject(HttpClient);
  protected readonly config = inject(AppConfigService);

  protected constructor(protected readonly resource: string) {}

  protected get url(): string { return `${this.config.apiUrl}/api/${this.resource}`; }

  list(filter?: ApiFilter): Observable<T[]> {
    let params = new HttpParams();
    for (const [k, v] of Object.entries(filter ?? {})) {
      if (v !== null && v !== undefined && v !== '') { params = params.set(k, String(v)); }
    }
    return this.http.get<T[]>(this.url, { params });
  }

  get(id: K): Observable<T> { return this.http.get<T>(`${this.url}/${encodeURIComponent(String(id))}`); }
  create(item: T): Observable<T> { return this.http.post<T>(this.url, item); }
  update(id: K, item: T): Observable<T> { return this.http.put<T>(`${this.url}/${encodeURIComponent(String(id))}`, item); }
  delete(id: K): Observable<void> { return this.http.delete<void>(`${this.url}/${encodeURIComponent(String(id))}`); }
}