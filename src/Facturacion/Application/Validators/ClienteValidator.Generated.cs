using FluentValidation;
using Facturacion.Application.Dtos;

namespace Facturacion.Application.Validators;


public partial class ClienteValidator : AbstractValidator<ClienteDto>
{
    public ClienteValidator()
    {
        RuleFor(x => x.TipoIdentificacionId).NotNull().WithMessage("Seleccione tipo identificacion.");
        RuleFor(x => x.Identificacion).NotEmpty().WithMessage("Identificacion es obligatorio.");
        RuleFor(x => x.Identificacion).MaximumLength(20).WithMessage("Identificacion admite maximo 20 caracteres.");
        RuleFor(x => x.Nombre).NotEmpty().WithMessage("Nombre es obligatorio.");
        RuleFor(x => x.Nombre).MaximumLength(150).WithMessage("Nombre admite maximo 150 caracteres.");
        RuleFor(x => x.Email).MaximumLength(120).WithMessage("Email admite maximo 120 caracteres.");
        RuleFor(x => x.Telefono).MaximumLength(30).WithMessage("Telefono admite maximo 30 caracteres.");
        RuleFor(x => x.Direccion).MaximumLength(250).WithMessage("Direccion admite maximo 250 caracteres.");

        ConfigureExtra();
    }

    partial void ConfigureExtra();
}