using System.ComponentModel.DataAnnotations;
using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record SignUpDto
{
    public int Id { get; init; }
    public int SessionId { get; init; }
    public int MemberId { get; init; }
    public SessionStatusType Status { get; init; }
    public DateTime SignedUpAt { get; init; }
    public DateTime? ConfirmedAt { get; init; }
}

public record CreateSignUpDto
{
    [Required]
    public int SessionId { get; init; }

    [Required]
    public int MemberId { get; init; }
}

public record UpdateSignUpDto
{
    [Required]
    public SessionStatusType Status { get; init; }
}