using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

public record WishDto
{
    public int Id { get; init; }
    public int GameId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public string Priority { get; init; } = string.Empty;
    public string Condition { get; init; } = string.Empty;
    public string Edition { get; init; } = string.Empty;
    public int Offers { get; init; }
}

public record CreateWishDto
{
    [Range(1, int.MaxValue)]
    public int UserId { get; init; }
    [Range(1, int.MaxValue)]
    public int GameId { get; init; }
    [Required]
    public string Priority { get; init; } = string.Empty;
    [Required]
    public string Condition { get; init; } = string.Empty;
    [Required]
    public string Edition { get; init; } = string.Empty;
}
