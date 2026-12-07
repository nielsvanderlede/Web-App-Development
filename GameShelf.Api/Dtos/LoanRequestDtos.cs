using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

// Een leenaanvraag met de doos, het spel en de eigenaar van de doos erbij.
// Geen create-DTO: de aanvraag heeft alleen de doos (uit de URL) en de aanvrager (uit het token) nodig.
public record LoanRequestDto
{
    public int Id { get; init; }
    public LoanRequestBoxDto Box { get; init; } = null!;
    public BoxGameDto Game { get; init; } = null!;
    public BoxOwnerDto Owner { get; init; } = null!;
    public LoanRequestStatus Status { get; init; }
    public DateTime CreatedAt { get; init; }
}

public record LoanRequestBoxDto
{
    public int Id { get; init; }
    public string Condition { get; init; } = string.Empty;
    // true = de eigenaar heeft de doos van de uitleenlijst gehaald.
    public bool IsArchived { get; init; }
}
