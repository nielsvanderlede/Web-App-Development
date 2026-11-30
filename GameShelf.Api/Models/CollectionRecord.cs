using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Controllers;

namespace GameShelf.Api.Models;

public enum Condition
{
    NEW = "New",
    GOOD_AS_NEW = "Good as new",
    BAD = "Bad"
}

public enum Status
{
    NOT_PLAYED = "Not played",
    IN_PROGRESS = "In progress",
    PLAYED = "Played"
}

public class CollectionRecord
{
    public int Id { get; set; }

    public int GameId { get; set; }
    [ForeignKey(nameof(GameId))]
    [InverseProperty(nameof(Games.Id))]
    public Game Game { get; set; }

    public int ShelfId { get; set; }
    [ForeignKey(nameof(ShelfId))]
    [InverseProperty(nameof(Shelves.Id))]
    public Shelf Shelf { get; set; }

    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}