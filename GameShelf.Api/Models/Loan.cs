using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

// Een doos die op een clubavond van hand is gewisseld, op basis van een goedgekeurde aanvraag.
public class Loan : IEntity
{
    public int Id { get; set; }

    // De aanvraag waar deze lening uit komt; elke aanvraag levert hooguit één lening op.
    public int LoanRequestId { get; set; }
    public LoanRequest LoanRequest { get; set; } = null!;

    public int CollectionRecordId { get; set; }
    public CollectionRecord CollectionRecord { get; set; } = null!;

    // De lener: het lid dat de aanvraag deed.
    public int BorrowerId { get; set; }
    [ForeignKey(nameof(BorrowerId))]
    public User Borrower { get; set; } = null!;

    public DateOnly StartDate { get; set; }

    // De afgesproken inleverdatum.
    public DateOnly DueDate { get; set; }

    public bool IsExtended { get; set; }

    // Leeg zolang de doos is uitgeleend.
    public DateOnly? ReturnedOn { get; set; }
}
