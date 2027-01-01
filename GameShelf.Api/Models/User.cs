using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Models;
[Index(nameof(Email), IsUnique = true)]
public class User : IEntity
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;

    [InverseProperty(nameof(Wish.User))]
    public List<Wish> Wishes = [];

    [InverseProperty(nameof(Shelf.User))]
    public List<Shelf> Shelves = [];

    // Nieuwe gebruikers zijn altijd lid; een manager wordt alleen via de database/seed aangemaakt.
    public string Role { get; set; } = Roles.Member;

    // Commissieleden zijn gewone leden met extra rechten; dit staat los van Role.
    // Net als manager alleen via de database/seed in te stellen, nooit via de API.
    public bool IsCommittee { get; set; }
}