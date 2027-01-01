using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using GameShelf.Api.Models;
using Microsoft.IdentityModel.Tokens;

namespace GameShelf.Api.Services;

// Maakt een ondertekend JWT voor een ingelogde gebruiker.
// De server bewaart niets: alles wat hij later nodig heeft (wie is dit?) zit in het token,
// en de handtekening bewijst dat het token door ons is uitgegeven en niet is aangepast.
public class TokenService : ITokenService
{
    private readonly string _key;
    private readonly int _expiryMinutes;

    public TokenService(IConfiguration configuration)
    {
        _key = configuration["Jwt:Key"]
            ?? throw new InvalidOperationException("Missing configuration value Jwt:Key");
        _expiryMinutes = configuration.GetValue<int>("Jwt:ExpiryMinutes");
    }

    public string CreateToken(User user)
    {
        // Korte JWT-claimnamen. De JwtBearer-middleware vertaalt ze bij binnenkomst naar
        // ClaimTypes.NameIdentifier, ClaimTypes.Name, ClaimTypes.Email en ClaimTypes.Role.
        // Door die laatste werken [Authorize(Roles = ...)] en User.IsInRole(...).
        var claims = new List<Claim>
        {
            new("sub", user.Id.ToString()),
            new("unique_name", user.Name),
            new("email", user.Email),
            new("role", user.Role),
        };

        // Een tweede rol naast member/manager, zodat [Authorize(Roles = Roles.Committee)] werkt.
        if (user.IsCommittee)
            claims.Add(new Claim("role", Roles.Committee));

        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_key)),
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(_expiryMinutes),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
