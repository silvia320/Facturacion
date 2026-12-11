using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class ImpuestoValidator : AbstractValidator<ImpuestoDto>
{
    public ImpuestoValidator()
    {
        RuleFor(x => x.Nombre).NotEmpty().WithMessage("Nombre es obligatorio.");
        RuleFor(x => x.Nombre).MaximumLength(60).WithMessage("Nombre admite maximo 60 caracteres.");
        RuleFor(x => x.Porcentaje).NotNull().WithMessage("Porcentaje es obligatorio.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}