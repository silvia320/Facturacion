using System.Security.Cryptography;
using System.Text;

namespace Facturacion.Infrastructure.Security;

public interface ICredentialValidator
{
    Task<bool> ValidateAsync(string username, string password, CancellationToken ct = default);
}

public class EnvCredentialValidator : ICredentialValidator
{
    private readonly string _user;
    private readonly string _password;

    public EnvCredentialValidator(IConfiguration c)
    {
        _user = c["AUTH_USER"] ?? throw new InvalidOperationException("Falta AUTH_USER (ver sample.env)");
        _password = c["AUTH_PASSWORD"] ?? throw new InvalidOperationException("Falta AUTH_PASSWORD (ver sample.env)");
    }

    public Task<bool> ValidateAsync(string username, string password, CancellationToken ct = default)
        => Task.FromResult(Same(username, _user) & Same(password, _password));

    private static bool Same(string a, string b)
        => CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(a), Encoding.UTF8.GetBytes(b));
}