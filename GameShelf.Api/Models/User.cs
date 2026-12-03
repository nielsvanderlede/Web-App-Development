using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Models;
[Index(nameof(Email), IsUnique = true)]
public class User : IEntity
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;

    // Nieuwe gebruikers zijn altijd lid; een manager wordt alleen via de database/seed aangemaakt.
    public string Role { get; set; } = Roles.Member;
}