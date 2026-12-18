using System.ComponentModel.DataAnnotations;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record CreateOfferDto
{
    [Range(1, int.MaxValue)]
    public int MakerId { get; init; }

    [Range(1, int.MaxValue)]
    public int RequestedGameId { get; init; }
}

public record OfferDto
{
    public int Id { get; init; }
    public int WishId { get; init; }
    public int MakerId { get; init; }
    public int RequestedGameId { get; init; }
    public DateOnly OfferedOn { get; init; }
    public OfferStatus Status { get; init; }
    // Wordt voor elke response opnieuw berekend en staat niet in de database.
    public bool IsValid { get; init; }
}

public record OfferPartyDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
}

public record OfferGameDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
}

public record OfferListDto
{
    public int Id { get; init; }
    public int WishId { get; init; }
    public OfferPartyDto OtherParty { get; init; } = null!;
    public OfferGameDto OfferedGame { get; init; } = null!;
    public OfferGameDto RequestedGame { get; init; } = null!;
    public DateOnly OfferedOn { get; init; }
    public OfferStatus Status { get; init; }
    public bool IsValid { get; init; }
}
