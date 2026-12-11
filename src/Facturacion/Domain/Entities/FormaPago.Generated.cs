
namespace Facturacion.Domain.Entities;

public partial class FormaPago
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;

    
    public ICollection<Factura> Facturas { get; set; } = new List<Factura>();
}