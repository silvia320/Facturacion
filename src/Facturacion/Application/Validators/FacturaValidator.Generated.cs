using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class FacturaValidator : AbstractValidator<FacturaDto>
{
    public FacturaValidator()
    {
        RuleFor(x => x.Numero).NotEmpty().WithMessage("Numero es obligatorio.");
        RuleFor(x => x.Numero).MaximumLength(20).WithMessage("Numero admite maximo 20 caracteres.");
        RuleFor(x => x.ClienteId).NotNull().WithMessage("Seleccione cliente.");
        RuleFor(x => x.FormaPagoId).NotNull().WithMessage("Seleccione forma pago.");
        RuleFor(x => x.Estado).NotEmpty().WithMessage("Estado es obligatorio.");
        RuleFor(x => x.Estado).MaximumLength(15).WithMessage("Estado admite maximo 15 caracteres.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}