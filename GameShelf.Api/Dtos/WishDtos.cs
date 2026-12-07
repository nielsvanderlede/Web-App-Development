using System.ComponentModel.DataAnnotations;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record WishDto
{
    public int Id { get; init; }
    public int GameId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public WishPriority Priority { get; init; }
    public WishCondition Condition { get; init; }
    public WishEdition Edition { get; init; }
    public bool IsOpen { get; init; }
}

// Geen UserId: de wens hoort altijd bij de ingelogde gebruiker (uit het token).
public record CreateWishDto
{
    [Range(1, int.MaxValue)]
    public int UserId { get; init; }
    [Range(1, int.MaxValue)]
    public User User { get; set; } = null!;
    public int GameId { get; init; }
    [Required]
    [EnumDataType(typeof(WishPriority))]
    public WishPriority? Priority { get; init; }
    [Required]
    [EnumDataType(typeof(WishCondition))]
    public WishCondition? Condition { get; init; }
    [Required]
    [EnumDataType(typeof(WishEdition))]
    public WishEdition? Edition { get; init; }
}
