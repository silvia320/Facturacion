export interface FacturaDetalle {
  Id?: number;
  FacturaId: number;
  ProductoId: number;
  Descripcion: string;
  Cantidad: number;
  PrecioUnitario: number;
  Descuento?: number;
  ImpuestoId: number;
  PorcentajeImpuesto?: number;
  Subtotal?: number;
  ValorImpuesto?: number;
  Total?: number;
}