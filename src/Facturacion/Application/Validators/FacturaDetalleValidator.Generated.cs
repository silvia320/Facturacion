using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class FacturaDetalleValidator : AbstractValidator<FacturaDetalleDto>
{
    public FacturaDetalleValidator()
    {
        RuleFor(x => x.FacturaId).NotNull().WithMessage("Seleccione factura.");
        RuleFor(x => x.ProductoId).NotNull().WithMessage("Seleccione producto.");
        RuleFor(x => x.Descripcion).NotEmpty().WithMessage("Descripcion es obligatorio.");
        RuleFor(x => x.Descripcion).MaximumLength(250).WithMessage("Descripcion admite maximo 250 caracteres.");
        RuleFor(x => x.Cantidad).NotNull().WithMessage("Cantidad es obligatorio.");
        RuleFor(x => x.PrecioUnitario).NotNull().WithMessage("Precio unitario es obligatorio.");
        RuleFor(x => x.ImpuestoId).NotNull().WithMessage("Seleccione impuesto.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}