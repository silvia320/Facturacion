export interface Factura {
  Id?: number;
  Numero: string;
  FechaEmision?: string;
  FechaVencimiento?: string | null;
  ClienteId: number;
  FormaPagoId: number;
  Estado?: string;
  Subtotal?: number;
  Descuento?: number;
  Impuestos?: number;
  Total?: number;
  Observaciones?: string | null;
}