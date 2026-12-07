using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

// Een doos is het fysieke exemplaar dat een lid uitleent. Staat los van de collectie (Shelf):
// je kunt een doos aanbieden van een spel dat niet in je collectie staat.
public class Box : IEntity
{
    public int Id { get; set; }

    // De eigenaar; komt altijd uit het token.
    public int UserId { get; set; }
    [ForeignKey(nameof(UserId))]
    public User User { get; set; } = null!;

    public int GameId { get; set; }
    public Game Game { get; set; } = null!;

    // Vrije tekst, bijv. "Tien jaar oud, doos ingedeukt, alles compleet".
    public string Condition { get; set; } = string.Empty;

    // Soft delete: een gearchiveerde doos staat niet meer op de uitleenlijst,
    // maar blijft bestaan zodat afgeronde aanvragen (Approved/Rejected) bewaard blijven.
    public bool IsArchived { get; set; }
}
