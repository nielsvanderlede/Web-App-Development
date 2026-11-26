namespace GameShelf.Api.Models;

public class Wish : IEntity
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public User User { get; set; } = null!;
    public int GameId { get; set; }
    public Game Game { get; set; } = null!;
    public string Priority { get; set; } = string.Empty;
    public string Condition { get; set; } = string.Empty;
    public string Edition { get; set; } = string.Empty;
    public int Offers { get; set; }
}
