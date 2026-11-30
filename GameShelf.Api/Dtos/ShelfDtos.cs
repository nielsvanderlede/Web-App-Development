using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record ShelfDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public User User { get; init; } = null!;
}

public record CreateShelfDto
{
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public int UserId { get; init; }
}

public record UpdateShelfDto
{
    public string Title { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public int UserId { get; init; }
}