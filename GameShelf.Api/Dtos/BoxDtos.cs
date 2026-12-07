using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

// Een doos op de uitleenlijst, met het spel en de eigenaar erbij.
public record BoxDto
{
    public int Id { get; init; }
    public BoxGameDto Game { get; init; } = null!;
    public BoxOwnerDto Owner { get; init; } = null!;
    public string Condition { get; init; } = string.Empty;
}

public record BoxGameDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
}

// Bewust geen e-mailadres: de uitleenlijst is zichtbaar voor elk lid.
public record BoxOwnerDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
}

// Geen UserId: de eigenaar is altijd de ingelogde gebruiker (uit het token).
public record CreateBoxDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Kies een spel.")]
    public int GameId { get; init; }
    [Required(ErrorMessage = "Staat is verplicht."), StringLength(500, ErrorMessage = "Staat mag maximaal 500 tekens zijn.")]
    public string Condition { get; init; } = string.Empty;
}

public record UpdateBoxDto
{
    [Required(ErrorMessage = "Staat is verplicht."), StringLength(500, ErrorMessage = "Staat mag maximaal 500 tekens zijn.")]
    public string Condition { get; init; } = string.Empty;
}
