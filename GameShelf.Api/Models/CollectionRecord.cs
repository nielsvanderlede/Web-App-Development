using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Controllers;

namespace GameShelf.Api.Models;

public enum Condition
{
    NEW,
    GOOD_AS_NEW,
    BAD
}

public enum Status
{
    NOT_PLAYED,
    IN_PROGRESS,
    PLAYED
}

public class CollectionRecord : IEntity
{
    public int Id { get; set; }

    public int GameId { get; set; }
    [ForeignKey(nameof(GameId))]

    public int ShelfId { get; set; }
    [ForeignKey(nameof(ShelfId))]
    [InverseProperty(nameof(Shelf.CollectionRecords))]
    public Shelf Shelf { get; set; }

    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}