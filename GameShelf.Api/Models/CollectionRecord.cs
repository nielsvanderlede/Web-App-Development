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
    NotPlayed,
    InProgress,
    Played
}

public class CollectionRecord : IEntity
{
    public int Id { get; set; }

    // De eigenaar; komt altijd uit het token.
    public int UserId { get; set; }
    [ForeignKey(nameof(UserId))]
    public User User { get; set; } = null!;

    public int GameId { get; set; }

    // Optioneel: een spel kan in de collectie zitten zonder op een plank te staan.
    public int? ShelfId { get; set; }
    [ForeignKey(nameof(ShelfId))]
    [InverseProperty(nameof(Shelf.CollectionRecords))]
    public Shelf? Shelf { get; set; }

    public Condition Condition { get; set; }
    public Status Status { get; set; }
    public int NumberOfPlays { get; set; }
    // Leeg = nog geen beoordeling, anders 1 t/m 5.
    public int? Rating { get; set; }
    public string Note { get; set; }

    // Soft delete: een gearchiveerde doos staat niet meer op de uitleenlijst,
    // maar blijft bestaan zodat afgeronde aanvragen (Approved/Rejected) bewaard blijven.
    public bool IsArchived { get; set; }
}