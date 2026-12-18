using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

public class SignUp : IEntity
{
    public int Id { get; init; }
    public int SessionId { get; set; }
    [ForeignKey(nameof(SessionId))]
    public Session Session { get; set; } = null!;
    public int MemberId { get; set; }
    [ForeignKey(nameof(MemberId))]
    public User Member { get; set; } = null!;
    public int? GameId { get; set; }

    [ForeignKey(nameof(GameId))]
    public Game Game { get; set; } = null!;
    public SignUpStatusType Status { get; set; }
    public DateTime SignedUpAt { get; set; }
    public DateTime? ConfirmedAt { get; set; }

}