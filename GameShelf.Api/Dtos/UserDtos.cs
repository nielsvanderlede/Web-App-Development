using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

// Wachtwoordeisen op één plek, zodat registreren en wijzigen dezelfde regel gebruiken.
// Houd dit gelijk aan frontend-app/src/auth/passwordRules.ts.
public static class PasswordRules
{
    // Minstens één kleine letter, hoofdletter, cijfer en speciaal teken (alles behalve letter/cijfer).
    // De lengte (8-100) wordt apart gecontroleerd met [StringLength].
    public const string Pattern = @"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$";

    public const string ErrorMessage =
        "Wachtwoord moet een kleine letter, een hoofdletter, een cijfer en een speciaal teken bevatten.";
}

// Response-DTO: geen validatie nodig, en ook geen wachtwoord (zie tips)
public record UserDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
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
    [RegularExpression(PasswordRules.Pattern, ErrorMessage = PasswordRules.ErrorMessage)]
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
    [RegularExpression(PasswordRules.Pattern, ErrorMessage = PasswordRules.ErrorMessage)]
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