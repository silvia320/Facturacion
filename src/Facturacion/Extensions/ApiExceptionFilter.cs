using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.EntityFrameworkCore;
using Facturacion.Domain.Common;

namespace Facturacion.Extensions;

public class ApiExceptionFilter : IExceptionFilter
{
    private readonly ILogger<ApiExceptionFilter> _log;
    public ApiExceptionFilter(ILogger<ApiExceptionFilter> log) => _log = log;

    public void OnException(ExceptionContext context)
    {
        switch (context.Exception)
        {
            case FluentValidation.ValidationException v:
                context.Result = new BadRequestObjectResult(new
                {
                    errors = v.Errors.GroupBy(e => e.PropertyName).ToDictionary(g => g.Key, g => g.First().ErrorMessage)
                });
                break;
            case BusinessRuleException b:
                context.Result = new ConflictObjectResult(new { message = b.Message });
                break;
            case DbUpdateException d:
                context.Result = new ConflictObjectResult(new { message = DbErrors.Describe(d) });
                break;
            default:
                _log.LogError(context.Exception, "Error no controlado");
                context.Result = new ObjectResult(new { message = "Error inesperado." }) { StatusCode = 500 };
                break;
        }
        context.ExceptionHandled = true;
    }
}