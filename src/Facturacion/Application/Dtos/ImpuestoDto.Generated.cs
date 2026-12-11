namespace Facturacion.Application.Dtos;


public partial class ImpuestoDto
{
    public int? Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public decimal? Porcentaje { get; set; }
}