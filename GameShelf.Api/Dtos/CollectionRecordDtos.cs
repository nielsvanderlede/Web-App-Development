using System.ComponentModel.DataAnnotations.Schema;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record CollectionRecordDto
{
    public int Id { get; set; }
    public int UserId {  get; set; }
    public int GameId { get; set; }
    public CollectionRecordShelfDto Shelf { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
    public bool IsArchived { get; set; }
}

public record CollectionRecordListDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int GameId { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
    public bool IsArchived { get; set; }
}

public record CreateCollectionRecordDto
{
    public int UserId { get; set; }
    public int GameId { get; set; }
    public int ShelfId { get; set; }
    public int Condition { get; set; }
    public int Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}

public record UpdateCollectionRecordDto
{
    public int UserId { get; set; }
    public int GameId { get; set; }
    public int ShelfId { get; set; }
    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    public string Note { get; set; }
}