namespace Facturacion.Domain.Entities;

public partial class Producto
{
    public int Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public decimal PrecioUnitario { get; set; }
    public int ImpuestoId { get; set; }
    public bool Activo { get; set; }

    
    public Impuesto? Impuesto { get; set; }
    public ICollection<FacturaDetalle> FacturaDetalles { get; set; } = new List<FacturaDetalle>();
}