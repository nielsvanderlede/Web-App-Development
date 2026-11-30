using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record CollectionRecordDto
{
    public int Id { get; set; }
    public GameDto Game { get; set; }
    public ShelfDto Shelf { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}

public record CollectionRecordListDto
{
    public int Id { get; set; }
    public GameDto Game { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}

public record CreateCollectionRecordDto
{
    public int GameId { get; set; }
    public int ShelfId { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}

public record UpdateCollectionRecordDto
{
    public int GameId { get; set; }
    public int ShelfId { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}