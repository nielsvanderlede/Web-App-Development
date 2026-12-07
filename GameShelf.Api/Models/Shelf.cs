using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

public class Shelf : IEntity
{
    public int Id { get; set; }
    public int UserId { get; set; }
    [ForeignKey(nameof(UserId))]
    public User User { get; set; } = null!;
    public string Title { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    [InverseProperty(nameof(CollectionRecord.Shelf))]
    public List<CollectionRecord> CollectionRecords { get; set; } = [];
}