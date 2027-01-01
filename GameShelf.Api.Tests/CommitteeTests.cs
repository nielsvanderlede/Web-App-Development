using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using GameShelf.Api.Extensions;
using GameShelf.Api.Models;
using GameShelf.Api.Services;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace GameShelf.Api.Tests;

public class CommitteeTests
{
    private const string Key = "test-only-signing-key-that-is-long-enough-0123456789";

    [Fact]
    public void NewUserIsNotCommittee()
    {
        Assert.False(new User().IsCommittee);
    }

    [Fact]
    public void TokenOfCommitteeMemberIsRecognised()
    {
        var principal = ReadToken(new User { Id = 1, IsCommittee = true });

        Assert.True(principal.IsCommittee());
        // Een commissielid blijft een gewoon lid.
        Assert.True(principal.IsInRole(Roles.Member));
    }

    [Theory]
    [InlineData(Roles.Member)]
    [InlineData(Roles.Manager)]
    public void TokenOfOtherUserIsNotCommittee(string role)
    {
        var principal = ReadToken(new User { Id = 1, Role = role });

        Assert.False(principal.IsCommittee());
    }

    // Maakt een token en leest het terug zoals de API dat bij een verzoek doet.
    private static ClaimsPrincipal ReadToken(User user)
    {
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"] = Key,
                ["Jwt:ExpiryMinutes"] = "60"
            })
            .Build();
        var token = new TokenService(configuration).CreateToken(user);

        return new JwtSecurityTokenHandler().ValidateToken(token, new TokenValidationParameters
        {
            ValidateIssuer = false,
            ValidateAudience = false,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Key))
        }, out _);
    }
}
