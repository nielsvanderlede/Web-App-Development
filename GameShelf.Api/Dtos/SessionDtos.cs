using GameShelf.Api.Models;

namespace GameShelf.Api.Dtos;

public record SessionDto
{
    public int Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public DateOnly Date { get; init; }
    public TimeOnly Time { get; init; }
    public string Location { get; init; } = string.Empty;
    public string Room { get; init; } = string.Empty;
    public List<string> Participants { get; init; } = [];
    public string ImageUrl { get; init; } = string.Empty;
    public int MinPlayers { get; init; }
    public int MaxPlayers { get; init; }
    public string Organizer { get; init; } = string.Empty;
    public StatusTypes Status { get; init; } = StatusTypes.ACTIVE;

}

// Geen Organisator en Participants: de server vult die met de ingelogde gebruiker (uit het token).
public record CreateSessionDto
{
    public string Title { get; init; } = string.Empty;
    public DateOnly Date { get; init; }
    public TimeOnly Time { get; init; }
    public string Location { get; init; } = string.Empty;
    public string Room { get; init; } = string.Empty;
    public string ImageUrl { get; init; } = string.Empty;
    public int MinPlayers { get; init; }
    public int MaxPlayers { get; init; }
    public string Organizer { get; init; } = string.Empty;

    public StatusTypes Status { get; init; } = StatusTypes.ACTIVE;

}

public record UpdateSessionDto : CreateSessionDto;
