using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class ProductoValidator : AbstractValidator<ProductoDto>
{
    public ProductoValidator()
    {
        RuleFor(x => x.Codigo).NotEmpty().WithMessage("Codigo es obligatorio.");
        RuleFor(x => x.Codigo).MaximumLength(30).WithMessage("Codigo admite maximo 30 caracteres.");
        RuleFor(x => x.Nombre).NotEmpty().WithMessage("Nombre es obligatorio.");
        RuleFor(x => x.Nombre).MaximumLength(150).WithMessage("Nombre admite maximo 150 caracteres.");
        RuleFor(x => x.PrecioUnitario).NotNull().WithMessage("Precio unitario es obligatorio.");
        RuleFor(x => x.ImpuestoId).NotNull().WithMessage("Seleccione impuesto.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}