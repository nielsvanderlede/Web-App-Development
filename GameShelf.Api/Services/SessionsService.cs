using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class SessionService : ISessionService
{
    private readonly IRepository<Session> _sessions;

    public SessionService(IRepository<Session> sessions)
    {
        _sessions = sessions;
    }

    public async Task<List<SessionDto>> GetAllAsync()
    {
        var sessions = await _sessions.GetAllAsync();
        return sessions.Select(ToDto).ToList();
    }

    public async Task<SessionDto?> GetByIdAsync(int id)
    {
        var session = await _sessions.GetByIdAsync(id);
        return session is null ? null : ToDto(session);
    }

    private static SessionDto ToDto(Session session) => new()
    {
        Id = session.Id,
        Title = session.Title,
        Date = session.Date,
        Time = session.Time,
        Location = session.Location,
        Room = session.Room,
        Participants = session.Participants,
        ImageUrl = session.ImageUrl,
        MinPlayers = session.MinPlayers,
        MaxPlayers = session.MaxPlayers,
        Organisator = session.Organisator,
        Status = session.Status,
    };

    public Task<CreateSessionDto?> CreateAsync(CreateSessionDto createSessionDto)
    {
        await ValidateRulesAsync(dto.Title, dto.Year, dto.MinPlayers, dto.MaxPlayers, excludeId: null);
    title: string;
    date: string;          // "YYYY-MM-DD"
    time: string;          // "HH:mm" (of "HH:mm:ss")
    location: string;
    room: string;
    participants: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    organisator: string;
    status: SessionStatus;
        var session = new Session
        {
            Title = dto.Title.Trim(),
            Date = dto.Date,
            Time = dto.Time,
            Location = dto.Location,
            Room = dto.Room,
            Participants = dto.Participants,
            ImageUrl = dto.ImageUrl
            MinPlayers = dto.MinPlayers,
            MaxPlayers = dto.MaxPlayers,
            PlayingTime = dto.PlayingTime,
            Rating = dto.Rating
        };

        _sessions.Add(session);
        await _sessions.SaveChangesAsync();
        return ToDto(session);
    }

    // Business rules that need more than one field or the database.
    // Input-shape rules (required, length, range) live on the DTOs as attributes.
    private async Task ValidateRulesAsync(string title, int year, int minPlayers, int maxPlayers, int? excludeId)
    {
        // Upper bound moves with the calendar: games announced for next year are allowed.
        var maxYear = DateTime.UtcNow.Year + 1;
        if (year < MinYear || year > maxYear)
        {
            throw new ValidationFailedException(
                nameof(CreateGameDto.Year),
                $"Jaar moet tussen {MinYear} en {maxYear} liggen.");
        }

        if (maxPlayers < minPlayers)
        {
            throw new ValidationFailedException(
                nameof(CreateGameDto.MaxPlayers),
                "Maximum aantal spelers mag niet lager zijn dan het minimum.");
        }

        var trimmed = title.Trim();
        var games = await _games.GetAllAsync();
        var duplicate = games.Any(g =>
            g.Id != excludeId &&
            string.Equals(g.Title, trimmed, StringComparison.OrdinalIgnoreCase));

        if (duplicate)
        {
            throw new ConflictException(
                nameof(CreateGameDto.Title),
                $"Er bestaat al een spel met de titel \"{trimmed}\".");
        }
    }
}


