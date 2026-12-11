namespace Facturacion.Application.Dtos;


public partial class ProductoDto
{
    public int? Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public decimal? PrecioUnitario { get; set; }
    public int? ImpuestoId { get; set; }
    public bool Activo { get; set; }
}