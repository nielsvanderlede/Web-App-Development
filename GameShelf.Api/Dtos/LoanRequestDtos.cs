using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

// Een leenaanvraag met de doos, het spel en de eigenaar van de doos erbij.
// Geen create-DTO: de aanvraag heeft alleen de doos (uit de URL) en de aanvrager (uit het token) nodig.
public record LoanRequestDto
{
    public int Id { get; init; }
    public CollectionRecordDto CollectionRecord { get; init; } = null!;
    public GameDto Game { get; init; } = null!;
    public BoxOwnerDto Owner { get; init; } = null!;
    public LoanRequestStatus Status { get; init; }
    public DateTime CreatedAt { get; init; }
}

public record BoxOwnerDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
}