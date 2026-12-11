namespace Facturacion.Domain.Entities;

public partial class Factura
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public DateOnly FechaEmision { get; set; }
    public DateOnly? FechaVencimiento { get; set; }
    public int ClienteId { get; set; }
    public int FormaPagoId { get; set; }
    public string Estado { get; set; } = string.Empty;
    public decimal Subtotal { get; set; }
    public decimal Descuento { get; set; }
    public decimal Impuestos { get; set; }
    public decimal Total { get; set; }
    public string? Observaciones { get; set; }

    
    public Cliente? Cliente { get; set; }
    public FormaPago? FormaPago { get; set; }
    public ICollection<FacturaDetalle> FacturaDetalles { get; set; } = new List<FacturaDetalle>();
}