using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

public record GameDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public string Publisher { get; init; } = string.Empty;
    public int Year { get; init; }
    public List<string> Categories { get; init; } = [];
    public string ImageUrl { get; init; } = string.Empty;
    public int MinPlayers { get; init; }
    public int MaxPlayers { get; init; }
    public string PlayingTime { get; init; } = string.Empty;
    public int Rating { get; init; }
}

public record CreateGameDto
{
    [Required(ErrorMessage = "Titel is verplicht."), StringLength(100, ErrorMessage = "Titel mag maximaal 100 tekens zijn.")]
    public string Title { get; init; } = string.Empty;
    [StringLength(2000, ErrorMessage = "Beschrijving mag maximaal 2000 tekens zijn.")]
    public string Description { get; init; } = string.Empty;
    [StringLength(100, ErrorMessage = "Uitgever mag maximaal 100 tekens zijn.")]
    public string Publisher { get; init; } = string.Empty;
    public int Year { get; init; }
    [Required, MinLength(1, ErrorMessage = "Kies minimaal één categorie.")]
    public List<string> Categories { get; init; } = [];
    [StringLength(500, ErrorMessage = "Afbeelding-URL mag maximaal 500 tekens zijn.")]
    public string ImageUrl { get; init; } = string.Empty;
    [Range(1, 100, ErrorMessage = "Minimum aantal spelers moet tussen 1 en 100 liggen.")]
    public int MinPlayers { get; init; }
    [Range(1, 100, ErrorMessage = "Maximum aantal spelers moet tussen 1 en 100 liggen.")]
    public int MaxPlayers { get; init; }
    [StringLength(50, ErrorMessage = "Speelduur mag maximaal 50 tekens zijn.")]
    public string PlayingTime { get; init; } = string.Empty;
    [Range(1, 5, ErrorMessage = "Beoordeling moet tussen 1 en 5 liggen.")]
    public int Rating { get; init; }
}

public record UpdateGameDto
{
    [Required(ErrorMessage = "Titel is verplicht."), StringLength(100, ErrorMessage = "Titel mag maximaal 100 tekens zijn.")]
    public string Title { get; init; } = string.Empty;
    [StringLength(2000, ErrorMessage = "Beschrijving mag maximaal 2000 tekens zijn.")]
    public string Description { get; init; } = string.Empty;
    [StringLength(100, ErrorMessage = "Uitgever mag maximaal 100 tekens zijn.")]
    public string Publisher { get; init; } = string.Empty;
    public int Year { get; init; }
    [Required, MinLength(1, ErrorMessage = "Kies minimaal één categorie.")]
    public List<string> Categories { get; init; } = [];
    [StringLength(500, ErrorMessage = "Afbeelding-URL mag maximaal 500 tekens zijn.")]
    public string ImageUrl { get; init; } = string.Empty;
    [Range(1, 100, ErrorMessage = "Minimum aantal spelers moet tussen 1 en 100 liggen.")]
    public int MinPlayers { get; init; }
    [Range(1, 100, ErrorMessage = "Maximum aantal spelers moet tussen 1 en 100 liggen.")]
    public int MaxPlayers { get; init; }
    [StringLength(50, ErrorMessage = "Speelduur mag maximaal 50 tekens zijn.")]
    public string PlayingTime { get; init; } = string.Empty;
    [Range(0, 5, ErrorMessage = "Beoordeling moet tussen 0 en 5 liggen.")] // 0 = not rated yet
    public int Rating { get; init; }
}
