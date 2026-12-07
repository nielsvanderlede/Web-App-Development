namespace GameShelf.Api.Models;

public enum OfferStatus
{
    Open,
    Accepted,
    Rejected,
    Cancelled
}

public class Offer : IEntity
{
    public int Id { get; set; }
    public int WishId { get; set; }
    public Wish Wish { get; set; } = null!;
    public int MakerId { get; set; }
    public User Maker { get; set; } = null!;
    public int RequestedGameId { get; set; }
    public Game RequestedGame { get; set; } = null!;
    public DateOnly OfferedOn { get; set; }
    public OfferStatus Status { get; set; }
}
