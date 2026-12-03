using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

// Response-DTO: geen validatie nodig, en ook geen wachtwoord (zie tips)
public record UserDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;

    // Alleen zodat de frontend knoppen kan verbergen; de server controleert de rol uit het token.
    public string Role { get; set; } = string.Empty;
}

public record CreateUserDto
{
    [Required(ErrorMessage = "Naam is verplicht.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Naam moet tussen 2 en 100 tekens zijn.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "E-mailadres is verplicht.")]
    [EmailAddress(ErrorMessage = "Ongeldig e-mailadres.")]
    [StringLength(255, ErrorMessage = "E-mailadres mag maximaal 255 tekens zijn.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Wachtwoord is verplicht.")]
    [StringLength(100, MinimumLength = 8, ErrorMessage = "Wachtwoord moet tussen 8 en 100 tekens zijn.")]
    [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$",
        ErrorMessage = "Wachtwoord moet een hoofdletter, een kleine letter en een cijfer bevatten.")]
    public string Password { get; set; } = string.Empty;
}

public record UpdateUserDto
{
    [Required(ErrorMessage = "Naam is verplicht.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Naam moet tussen 2 en 100 tekens zijn.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "E-mailadres is verplicht.")]
    [EmailAddress(ErrorMessage = "Ongeldig e-mailadres.")]
    [StringLength(255, ErrorMessage = "E-mailadres mag maximaal 255 tekens zijn.")]
    public string Email { get; set; } = string.Empty;

    // Optioneel: alleen wijzigen als het is meegegeven
    [StringLength(100, MinimumLength = 8, ErrorMessage = "Wachtwoord moet tussen 8 en 100 tekens zijn.")]
    [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$",
        ErrorMessage = "Wachtwoord moet een hoofdletter, een kleine letter en een cijfer bevatten.")]
    public string? Password { get; set; }
}

public record LoginDto
{
    [Required(ErrorMessage = "E-mailadres is verplicht.")]
    [EmailAddress(ErrorMessage = "Ongeldig e-mailadres.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Wachtwoord is verplicht.")]
    public string Password { get; set; } = string.Empty;
}

// Antwoord op een geslaagde login: het token dat de frontend bij elk verzoek meestuurt,
// plus de gegevens die de frontend toont (naam, id). Nooit het wachtwoord(-hash).
public record LoginResponseDto
{
    public string Token { get; init; } = string.Empty;
    public UserDto User { get; init; } = new();
}
