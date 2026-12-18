using System.ComponentModel.DataAnnotations;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record SignUpDto
{
    public int Id { get; init; }
    public int SessionId { get; init; }
    public int MemberId { get; init; }
    public int? GameId { get; init; }
    public SignUpStatusType Status { get; init; }
    public DateTime SignedUpAt { get; init; }
    public DateTime? ConfirmedAt { get; init; }
}
public record CreateSignUpDto
{
    public int? GameId { get; init; }
}

public record UpdateSignUpDto
{
    [Required]
    public SignUpStatusType Status { get; init; }
    public int? GameId { get; init; }
}