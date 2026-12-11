namespace Facturacion.Infrastructure.Security;

public class JwtOptions
{
    public string Key { get; set; } = string.Empty;
    public string Issuer { get; set; } = "Facturacion";
    public string Audience { get; set; } = "Facturacion-clients";
    public int Minutes { get; set; } = 60;

    public static JwtOptions FromConfig(IConfiguration c)
    {
        var o = new JwtOptions
        {
            Key = c["JWT_KEY"] ?? throw new InvalidOperationException("Falta JWT_KEY (ver sample.env)"),
            Issuer = c["JWT_ISSUER"] ?? "Facturacion",
            Audience = c["JWT_AUDIENCE"] ?? "Facturacion-clients",
            Minutes = int.TryParse(c["JWT_MINUTES"], out var m) ? m : 60
        };
        if (o.Key.Length < 32) throw new InvalidOperationException("JWT_KEY debe tener al menos 32 caracteres.");
        return o;
    }
}