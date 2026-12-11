export type ColumnKind = 'int' | 'long' | 'decimal' | 'double' | 'string' | 'bool' | 'date' | 'datetime' | 'time' | 'guid';

export interface ColumnMeta {
  prop: string;
  label: string;
  kind: ColumnKind;
  input: string;
  required: boolean;
  max: number | null;
  pk: boolean;
  auto: boolean;
  fkRoute: string | null;       // si es llave foranea: ruta de la tabla padre (para el select)
  defaultValue: boolean | null;
}

export interface ChildMeta {
  path: string;                 // segmento de la ruta: /<padre>/:parentId/<path>
  route: string;                // tabla hija
  fk: string;                   // columna de la hija que apunta al padre
  label: string;
}

export interface EntityMeta {
  route: string;
  title: string;
  singular: string;
  pk: string;
  labelProp: string;
  columns: ColumnMeta[];
  children: ChildMeta[];
}

export interface FormDialogData<T> {
  item: T | null;
  fixed: Record<string, unknown>;   
}