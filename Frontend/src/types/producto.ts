export interface Producto {
  Id?: number;
  Codigo: string;
  Nombre: string;
  PrecioUnitario: number;
  ImpuestoId: number;
  Activo?: boolean;
}