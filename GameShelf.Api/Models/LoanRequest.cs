using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

// Een lid vraagt een doos van de uitleenlijst aan. Staat op Pending tot de eigenaar beslist.
public class LoanRequest : IEntity
{
    public int Id { get; set; }

    public int CollectionRecordId { get; set; }
    public CollectionRecord CollectionRecord { get; set; } = null!;

    // De aanvrager; komt altijd uit het token.
    public int UserId { get; set; }
    [ForeignKey(nameof(UserId))]
    public User User { get; set; } = null!;

    public LoanRequestStatus Status { get; set; } = LoanRequestStatus.Pending;

    // Moment van aanmaken, in UTC.
    public DateTime CreatedAt { get; set; }
}
