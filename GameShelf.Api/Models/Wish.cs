using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

public class Wish : IEntity
{
    public int Id { get; set; }
    public int UserId { get; set; }
    
    [ForeignKey(nameof(UserId))]
    public User User { get; set; } = null!;
    public int GameId { get; set; }
    public Game Game { get; set; } = null!;
    public WishPriority Priority { get; set; }
    public WishCondition Condition { get; set; }
    public WishEdition Edition { get; set; }
    public bool IsOpen { get; set; } = true;
}
