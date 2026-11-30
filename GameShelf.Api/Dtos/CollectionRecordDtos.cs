using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record CollectionRecordDto
{
    public int Id { get; set; },
    public GameDto Game { get; set; },
    public ShelfDto Shelf { get; set; },
    public Condition Condition { get; set; },
    public Status Status { get; set; },
    public int NumberOfPlays { get; set; },
    public string Note { get; set; }
}

public record CreateCollectionRecord
{
    public GameDto Game { get; set; },
    public ShelfDto Shelf { get; set; },
    public Condition Condition { get; set; },
    public Status Status { get; set; },
    public int NumberOfPlays { get; set; },
    public string Note { get; set; }
}

public record UpdateCollectionRecord
{
    public GameDto Game { get; set; },
    public ShelfDto Shelf { get; set; },
    public Condition Condition { get; set; },
    public Status Status { get; set; },
    public int NumberOfPlays { get; set; },
    public string Note { get; set; }
}