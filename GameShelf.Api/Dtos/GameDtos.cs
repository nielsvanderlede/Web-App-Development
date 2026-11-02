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
