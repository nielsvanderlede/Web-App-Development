using System.ComponentModel.DataAnnotations.Schema;

namespace GameShelf.Api.Models;

public class Session : IEntity
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateOnly Date { get; set; }
    public TimeOnly Time { get; set; }
    public string Location { get; set; } = string.Empty;
    public string Room { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public int Capacity { get; set; }
    public int HostId { get; set; }
    [ForeignKey(nameof(HostId))]
    public User Host { get; set; } = null!;
    public StatusTypes Status { get; set; } = StatusTypes.ACTIVE;
}