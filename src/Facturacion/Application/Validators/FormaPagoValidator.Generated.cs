using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class FormaPagoValidator : AbstractValidator<FormaPagoDto>
{
    public FormaPagoValidator()
    {
        RuleFor(x => x.Nombre).NotEmpty().WithMessage("Nombre es obligatorio.");
        RuleFor(x => x.Nombre).MaximumLength(60).WithMessage("Nombre admite maximo 60 caracteres.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}