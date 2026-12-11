using Facturacion.Application.Abstractions;
using Facturacion.Application.Services;

namespace Facturacion.Application;

public static class GeneratedServices
{
    public static IServiceCollection AddGeneratedServices(this IServiceCollection services)
    {
        services.AddScoped<ITipoIdentificacionService, TipoIdentificacionService>();
        services.AddScoped<IClienteService, ClienteService>();
        services.AddScoped<IImpuestoService, ImpuestoService>();
        services.AddScoped<IProductoService, ProductoService>();
        services.AddScoped<IFormaPagoService, FormaPagoService>();
        services.AddScoped<IFacturaService, FacturaService>();
        services.AddScoped<IFacturaDetalleService, FacturaDetalleService>();
        return services;
    }
}