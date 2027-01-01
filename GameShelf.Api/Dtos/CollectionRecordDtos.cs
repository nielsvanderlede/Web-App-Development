using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record CollectionRecordDto
{
    public int Id { get; set; }
    public int UserId {  get; set; }
    public int GameId { get; set; }
    // null = het spel staat niet op een plank.
    public CollectionRecordShelfDto? Shelf { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public int? Rating { get; set; }
    public string Note { get; set; }
    public bool IsArchived { get; set; }
}

public record CollectionRecordListDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int GameId { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public int? Rating { get; set; }
    public string Note { get; set; }
    public bool IsArchived { get; set; }
}

// Een spel toevoegen aan je collectie. Geen UserId, Status of NumberOfPlays:
// de eigenaar komt uit het token en een nieuw record is altijd NotPlayed en 0 keer gespeeld.
public record CreateCollectionRecordDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Kies een spel.")]
    public int GameId { get; init; }
    public int? ShelfId { get; init; }
    [EnumDataType(typeof(Condition), ErrorMessage = "Kies een geldige staat.")]
    public Condition? Condition { get; init; }
    [StringLength(500, ErrorMessage = "Notitie mag maximaal 500 tekens zijn.")]
    public string? Note { get; init; }
}

// Vervangt status, beoordeling en notitie; een weggelaten beoordeling of notitie wordt dus leeg.
public record UpdateCollectionRecordDto
{
    // Nullable + Required: zonder status in de body een 400, in plaats van stilletjes NotPlayed (0).
    [Required(ErrorMessage = "Kies een status."), EnumDataType(typeof(Status), ErrorMessage = "Kies een geldige status.")]
    public Status? Status { get; init; }
    [Range(1, 5, ErrorMessage = "Beoordeling moet tussen 1 en 5 liggen.")]
    public int? Rating { get; init; }
    [StringLength(500, ErrorMessage = "Notitie mag maximaal 500 tekens zijn.")]
    public string? Note { get; init; }
}

// Een doos op de uitleenlijst (#114): een collection record met het spel en de eigenaar erbij.
public record LendingBoxDto
{
    public int Id { get; init; }
    public LendingGameDto Game { get; init; } = null!;
    // Bewust geen e-mailadres: de uitleenlijst is zichtbaar voor elk lid.
    public BoxOwnerDto Owner { get; init; } = null!;
    public Condition Condition { get; init; }
    public string Note { get; init; } = string.Empty;
}

public record LendingGameDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
}

// Geen UserId: de eigenaar is altijd de ingelogde gebruiker (uit het token).
public record CreateLendingBoxDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Kies een spel.")]
    public int GameId { get; init; }
    [Range(1, int.MaxValue, ErrorMessage = "Kies een plank.")]
    public int ShelfId { get; init; }
    // Nullable + Required: zonder staat in de body een 400, in plaats van stilletjes NEW (0).
    [Required(ErrorMessage = "Kies een staat."), EnumDataType(typeof(Condition), ErrorMessage = "Kies een geldige staat.")]
    public Condition? Condition { get; init; }
    [StringLength(500, ErrorMessage = "Notitie mag maximaal 500 tekens zijn.")]
    public string? Note { get; init; }
}
