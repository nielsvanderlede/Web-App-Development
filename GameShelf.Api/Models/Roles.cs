namespace GameShelf.Api.Models;

// De rollen als vaste strings, zodat een typfout ("Manager", "admin") een compileerfout wordt.
// Ze komen in de database, in het token ("role"-claim) en in [Authorize(Roles = ...)].
public static class Roles
{
    public const string Member = "member";
    public const string Manager = "manager";

    // Staat niet in User.Role: TokenService voegt deze rol toe als User.IsCommittee waar is.
    public const string Committee = "committee";
}
