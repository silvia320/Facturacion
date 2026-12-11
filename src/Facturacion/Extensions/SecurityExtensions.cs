using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Facturacion.Infrastructure.Security;

namespace Facturacion.Extensions;

public static class SecurityExtensions
{
    public static IServiceCollection AddJwtSecurity(this IServiceCollection services, IConfiguration config)
    {
        var jwt = JwtOptions.FromConfig(config);
        services.AddSingleton(jwt);
        services.AddScoped<ITokenService, TokenService>();
        services.AddScoped<ICredentialValidator, EnvCredentialValidator>();

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(o =>
            {
                o.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidIssuer = jwt.Issuer,
                    ValidateAudience = true,
                    ValidAudience = jwt.Audience,
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.Key)),
                    ValidateLifetime = true,
                    ClockSkew = TimeSpan.FromSeconds(30)
                };
            });
        services.AddAuthorization();
        return services;
    }

    public static IServiceCollection AddFrontCors(this IServiceCollection services, IConfiguration config)
    {
        var origins = (config["CORS_ORIGINS"] ?? "http://localhost:4200")
            .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        services.AddCors(o => o.AddPolicy("Front", p => p.WithOrigins(origins).AllowAnyHeader().AllowAnyMethod()));
        return services;
    }
}