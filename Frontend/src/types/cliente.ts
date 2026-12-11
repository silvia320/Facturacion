export interface Cliente {
  Id?: number;
  TipoIdentificacionId: number;
  Identificacion: string;
  Nombre: string;
  Email?: string | null;
  Telefono?: string | null;
  Direccion?: string | null;
  Activo?: boolean;
}