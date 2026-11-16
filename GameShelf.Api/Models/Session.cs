namespace GameShelf.Api.Models;

public class Session : IEntity
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateOnly Date { get; set; }
    public TimeOnly Time { get; set; }
    public string Location { get; set; } = string.Empty;
    public string Room { get; set; } = string.Empty;
    public List<string> Participants { get; set; } = [];
    public string ImageUrl { get; set; } = string.Empty;
    public int MinPlayers { get; set; }
    public int MaxPlayers { get; set; }
    public string Organisator { get; set; } = string.Empty;
    public StatusTypes Status { get; set; } = StatusTypes.ACTIVE;
}