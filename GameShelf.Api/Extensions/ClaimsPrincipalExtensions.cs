using System.Security.Claims;
using GameShelf.Api.Models;

namespace GameShelf.Api.Extensions;

// Leest de ingelogde gebruiker uit het (al gevalideerde) token.
// Controllers gebruiken dit in plaats van een userId uit de body of URL,
// zodat niemand een actie namens een ander kan uitvoeren.
public static class ClaimsPrincipalExtensions
{
    public static int GetUserId(this ClaimsPrincipal user)
        => int.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    public static string GetUserName(this ClaimsPrincipal user)
        => user.FindFirstValue(ClaimTypes.Name) ?? string.Empty;

    public static string GetUserEmail(this ClaimsPrincipal user)
        => user.FindFirstValue(ClaimTypes.Email) ?? string.Empty;

    // Voor regels als "de host of een commissielid". Is een actie alleen voor de commissie,
    // gebruik dan [Authorize(Roles = Roles.Committee)].
    public static bool IsCommittee(this ClaimsPrincipal user)
        => user.IsInRole(Roles.Committee);
}
