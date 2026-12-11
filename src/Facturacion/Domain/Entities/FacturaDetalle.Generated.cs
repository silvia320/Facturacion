namespace Facturacion.Domain.Entities;

public partial class FacturaDetalle
{
    public int Id { get; set; }
    public int FacturaId { get; set; }
    public int ProductoId { get; set; }
    public string Descripcion { get; set; } = string.Empty;
    public decimal Cantidad { get; set; }
    public decimal PrecioUnitario { get; set; }
    public decimal Descuento { get; set; }
    public int ImpuestoId { get; set; }
    public decimal PorcentajeImpuesto { get; set; }
    public decimal Subtotal { get; set; }
    public decimal ValorImpuesto { get; set; }
    public decimal Total { get; set; }

    
    public Factura? Factura { get; set; }
    public Producto? Producto { get; set; }
    public Impuesto? Impuesto { get; set; }
}