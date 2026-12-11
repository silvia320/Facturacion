
namespace Facturacion.Domain.Entities;

public partial class Cliente
{
    public int Id { get; set; }
    public int TipoIdentificacionId { get; set; }
    public string Identificacion { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Telefono { get; set; }
    public string? Direccion { get; set; }
    public bool Activo { get; set; }

    
    public TipoIdentificacion? TipoIdentificacion { get; set; }
    public ICollection<Factura> Facturas { get; set; } = new List<Factura>();
}