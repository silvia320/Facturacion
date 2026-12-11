using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class TipoIdentificacionValidator : AbstractValidator<TipoIdentificacionDto>
{
    public TipoIdentificacionValidator()
    {
        RuleFor(x => x.Codigo).NotEmpty().WithMessage("Codigo es obligatorio.");
        RuleFor(x => x.Codigo).MaximumLength(10).WithMessage("Codigo admite maximo 10 caracteres.");
        RuleFor(x => x.Nombre).NotEmpty().WithMessage("Nombre es obligatorio.");
        RuleFor(x => x.Nombre).MaximumLength(80).WithMessage("Nombre admite maximo 80 caracteres.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}