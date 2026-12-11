using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Facturacion.Infrastructure.Security;

namespace Facturacion.Controllers;

public record LoginRequest(string? Username, string? Password);
public record LoginResponse(string Token, DateTime ExpiresAtUtc, string Username);

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly ICredentialValidator _credentials;
    private readonly ITokenService _tokens;

    public AuthController(ICredentialValidator credentials, ITokenService tokens)
    {
        _credentials = credentials;
        _tokens = tokens;
    }

    [HttpPost("login")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<LoginResponse>> Login(LoginRequest request, CancellationToken ct)
    {
        var user = request.Username ?? string.Empty;
        if (!await _credentials.ValidateAsync(user, request.Password ?? string.Empty, ct))
            return Unauthorized(new { message = "Usuario o clave incorrectos." });

        var (token, expires) = _tokens.Create(user);
        return new LoginResponse(token, expires, user);
    }

    [HttpGet("me")]
    [Authorize]
    public IActionResult Me() => Ok(new { Username = User.Identity?.Name });
}