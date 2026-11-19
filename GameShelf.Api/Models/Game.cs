namespace GameShelf.Api.Models;

public class Game : IEntity
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Publisher { get; set; } = string.Empty;
    public int Year { get; set; }
    public List<string> Categories { get; set; } = [];
    public string ImageUrl { get; set; } = string.Empty;
    public int MinPlayers { get; set; }
    public int MaxPlayers { get; set; }
    public string PlayingTime { get; set; } = string.Empty;
    public int Rating { get; set; } = 0;
}
