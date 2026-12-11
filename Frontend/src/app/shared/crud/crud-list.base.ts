import { Location } from '@angular/common';
import { Directive, OnInit, Type, ViewChild, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, forkJoin, map, of } from 'rxjs';
import { LookupItem } from '../../../types/lookup-item';
import { BaseApiService } from '../../services/base-api.service';
import { LookupService } from '../../services/lookup.service';
import { ConfirmDialogComponent } from '../confirm-dialog.component';
import { ChildMeta, ColumnMeta, EntityMeta } from './entity-meta';
import { errorMessage } from './form-utils';

/**
 * Logica comun de los listados (tabla Material): cargar, filtrar, paginar, crear/editar/eliminar y abrir subtablas.
 * Si el listado se abre como subtabla (/clientes/5/cuentas) filtra por la llave foranea del padre
 * y la deja fija al crear un registro nuevo.
 */
@Directive()
export abstract class CrudListBase<T extends object> implements OnInit {
  protected readonly dialog = inject(MatDialog);
  protected readonly snack = inject(MatSnackBar);
  protected readonly router = inject(Router);
  protected readonly route = inject(ActivatedRoute);
  protected readonly location = inject(Location);
  protected readonly lookups = inject(LookupService);

  readonly dataSource = new MatTableDataSource<T>([]);
  columns: ColumnMeta[] = [];
  displayedColumns: string[] = [];
  options: Record<string, LookupItem[]> = {};
  loading = false;
  parent: { prop: string; label: string; value: string | number; text: string } | null = null;

  @ViewChild(MatPaginator) set paginator(p: MatPaginator | undefined) {
    if (p) { this.dataSource.paginator = p; }
  }

  protected constructor(
    protected readonly api: BaseApiService<T, any>,
    readonly meta: EntityMeta,
    private readonly formComponent: Type<unknown>
  ) {}

  ngOnInit(): void {
    const pid = this.route.snapshot.paramMap.get('parentId');
    const fk = this.route.snapshot.data['fk'] as string | undefined;
    const fkCol = this.meta.columns.find(c => c.prop === fk);
    if (pid && fkCol) {
      const numeric = fkCol.kind === 'int' || fkCol.kind === 'long';
      this.parent = { prop: fkCol.prop, label: fkCol.label, value: numeric ? Number(pid) : pid, text: pid };
    }
    this.columns = this.meta.columns.filter(c => c.prop !== this.parent?.prop);
    this.displayedColumns = [...this.columns.map(c => c.prop), 'actions'];
    this.load();
  }

  load(): void {
    this.loading = true;
    const filter = this.parent ? { [this.parent.prop]: this.parent.value } : undefined;
    forkJoin({ rows: this.api.list(filter), opts: this.loadLookups() }).subscribe({
      next: ({ rows }) => {
        this.dataSource.data = rows;
        this.updateParentText();
        this.loading = false;
      },
      error: (e: HttpErrorResponse) => { this.loading = false; this.fail(e); }
    });
  }

  applyFilter(ev: Event): void {
    this.dataSource.filter = (ev.target as HTMLInputElement).value.trim().toLowerCase();
  }

  /** Texto de una celda: las llaves foraneas muestran el nombre del padre, no el id. */
  cell(row: unknown, c: ColumnMeta): string {
    const v = (row as Record<string, unknown>)[c.prop];
    if (v === null || v === undefined || v === '') { return ''; }
    if (c.fkRoute) {
      const o = this.options[c.fkRoute]?.find(x => String(x.Id) === String(v));
      return o ? o.Label : String(v);
    }
    switch (c.kind) {
      case 'bool': return v ? 'Si' : 'No';
      case 'datetime': return String(v).replace('T', ' ').slice(0, 16);
      case 'time': return String(v).slice(0, 5);
      default: return String(v);
    }
  }

  openForm(item?: T): void {
    const ref = this.dialog.open(this.formComponent, {
      width: '620px',
      maxWidth: '95vw',
      disableClose: true,
      data: { item: item ?? null, fixed: this.parent ? { [this.parent.prop]: this.parent.value } : {} }
    });
    ref.afterClosed().subscribe(saved => {
      if (saved) { this.afterChange('Guardado'); }
    });
  }

  remove(item: T): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Eliminar', message: 'Seguro que deseas eliminar este registro?' }
    });
    ref.afterClosed().subscribe(ok => {
      if (!ok) { return; }
      this.api.delete(this.idOf(item)).subscribe({
        next: () => this.afterChange('Eliminado'),
        error: (e: HttpErrorResponse) => this.fail(e)
      });
    });
  }

  openChild(item: T, child: ChildMeta): void {
    this.router.navigate(['/', this.meta.route, this.idOf(item), child.path]);
  }

  back(): void { this.location.back(); }

  protected idOf(item: T): any { return (item as unknown as Record<string, unknown>)[this.meta.pk]; }

  protected fail(e: HttpErrorResponse): void {
    this.snack.open(errorMessage(e), 'Cerrar', { duration: 6000 });
  }

  private afterChange(message: string): void {
    this.lookups.invalidate(this.meta.route);
    this.snack.open(message, undefined, { duration: 2500 });
    this.load();
  }

  private loadLookups(): Observable<void> {
    const routes = [...new Set(this.meta.columns.map(c => c.fkRoute).filter((r): r is string => !!r))];
    if (!routes.length) { return of(undefined); }
    return forkJoin(routes.map(r => this.lookups.get(r))).pipe(
      map(all => { routes.forEach((r, i) => (this.options[r] = all[i])); })
    );
  }

  private updateParentText(): void {
    if (!this.parent) { return; }
    const col = this.meta.columns.find(c => c.prop === this.parent!.prop);
    const o = col?.fkRoute ? this.options[col.fkRoute]?.find(x => String(x.Id) === String(this.parent!.value)) : undefined;
    if (o) { this.parent.text = o.Label; }
  }
}