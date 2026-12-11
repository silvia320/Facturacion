using FluentValidation;

namespace Facturacion.Application.Validators;

public partial class FacturaDetalleValidator
{
    partial void ConfigureExtra()
    {
        RuleFor(x => x.Cantidad).GreaterThan(0).WithMessage("La cantidad debe ser mayor a cero.");
        RuleFor(x => x.PrecioUnitario).GreaterThanOrEqualTo(0).WithMessage("El precio no puede ser negativo.");
        RuleFor(x => x.Descuento).GreaterThanOrEqualTo(0).WithMessage("El descuento no puede ser negativo.");
        RuleFor(x => x.Descuento)
            .Must((d, descuento) => (descuento ?? 0) <= (d.Cantidad ?? 0) * (d.PrecioUnitario ?? 0))
            .WithMessage("El descuento no puede superar el valor de la linea.");
    }
}
