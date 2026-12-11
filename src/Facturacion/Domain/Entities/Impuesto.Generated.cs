namespace Facturacion.Domain.Entities;

public partial class Impuesto
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public decimal Porcentaje { get; set; }

    
    public ICollection<Producto> Productos { get; set; } = new List<Producto>();
    public ICollection<FacturaDetalle> FacturaDetalles { get; set; } = new List<FacturaDetalle>();
}