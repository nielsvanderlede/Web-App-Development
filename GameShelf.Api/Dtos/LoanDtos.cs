using System.ComponentModel.DataAnnotations;

namespace GameShelf.Api.Dtos;

// Van de eigenaar en de lener alleen id en naam (geen e-mail).
public record LoanDto
{
    public int Id { get; init; }
    public int LoanRequestId { get; init; }
    public int CollectionRecordId { get; init; }
    public LendingGameDto Game { get; init; } = null!;
    public BoxOwnerDto Owner { get; init; } = null!;
    public LoanRequesterDto Borrower { get; init; } = null!;
    public DateOnly StartDate { get; init; }
    public DateOnly DueDate { get; init; }
    public bool IsExtended { get; init; }
    // null = nog uitgeleend.
    public DateOnly? ReturnedOn { get; init; }
}

// Alleen de inleverdatum: doos en lener komen uit de aanvraag, de startdatum is vandaag.
public record StartLoanDto
{
    // Nullable + Required: zonder datum in de body een 400, in plaats van stilletjes 1-1-0001.
    [Required(ErrorMessage = "Kies een inleverdatum.")]
    public DateOnly? DueDate { get; init; }
}
