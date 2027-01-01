using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class SessionService : ISessionService
{
    private readonly IRepository<Session> _sessions;
    private readonly IRepository<SignUp> _signUps;

    public SessionService(IRepository<Session> sessions, IRepository<SignUp> signups)
    {
        _sessions = sessions;
        _signUps = signups;
    }

    public async Task<List<SessionDto>> GetAllAsync()
    {
        var sessions = await _sessions.GetAllAsync();
        var now = DateTime.Now;

        sessions.ForEach(s =>
        {
            var start = s.Date.ToDateTime(s.Time);

            if (start < now && s.Status == StatusTypes.ACTIVE)
            {
                s.Status = StatusTypes.INACTIVE;
            }
        });
        return sessions
            .Where(s => s.Status != StatusTypes.ARCHIVED)
            .Select(ToDto)
            .ToList();
    }

    public async Task<SessionDto?> GetByIdAsync(int id)
    {
        var session = await _sessions.GetByIdAsync(id);
        var now = DateTime.Now;
        var start = session.Date.ToDateTime(session.Time);

        if (start < now && session.Status == StatusTypes.ACTIVE)
        {
            session.Status = StatusTypes.INACTIVE;
        }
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
        ImageUrl = session.ImageUrl,
        HostId = session.HostId,
        Status = session.Status,
    };

    // organisator komt van de controller, uit het token van de ingelogde gebruiker.
    // De organisator is automatisch de eerste deelnemer.
    public async Task<SessionDto?> CreateAsync(CreateSessionDto dto, int hostId)
    {
        await ValidateRulesAsync(dto.Title, dto.Date, dto.Time, dto.Location, dto.Room);
        var session = new Session
        {
            Title = dto.Title.Trim(),
            Date = dto.Date,
            Time = dto.Time,
            Location = dto.Location,
            Room = dto.Room,
            ImageUrl = dto.ImageUrl,
            HostId = hostId,
            Status = dto.Status
        };

        _sessions.Add(session);
        await _sessions.SaveChangesAsync();
        return ToDto(session);
    }

    // Business rules that need more than one field or the database.
    // Input-shape rules (required, length, range) live on the DTOs as attributes.
    private async Task ValidateRulesAsync(string title, DateOnly date, TimeOnly time, string location, string room)
    {
        // Een sessie mag niet in het verleden gepland worden.
        var now = DateTime.Now;
        var today = DateOnly.FromDateTime(now);

        if (date < today || (date == today && time < TimeOnly.FromDateTime(now)))
        {
            throw new ValidationFailedException(
                nameof(CreateSessionDto.Date),
                "De sessie mag niet in het verleden liggen.");
        }

        // Optioneel: niet te ver vooruit plannen.
        var maxDate = today.AddYears(1);
        if (date > maxDate)
        {
            throw new ValidationFailedException(
                nameof(CreateSessionDto.Date),
                $"De datum mag niet later liggen dan {maxDate:dd-MM-yyyy}.");
        }

        if (string.IsNullOrWhiteSpace(title))
        {
            throw new ValidationFailedException(
                nameof(CreateSessionDto.Title),
                "Titel is verplicht.");
        }

        // Dezelfde ruimte mag niet twee keer op hetzelfde moment geboekt zijn.
        var sessions = await _sessions.GetAllAsync();
        var conflict = sessions.Any(s =>
            s.Status == StatusTypes.ACTIVE &&
            s.Date == date &&
            s.Time == time &&
            string.Equals(s.Location, location.Trim(), StringComparison.OrdinalIgnoreCase) &&
            string.Equals(s.Room, room.Trim(), StringComparison.OrdinalIgnoreCase));

        if (conflict)
        {
            throw new ConflictException(
                nameof(CreateSessionDto.Room),
                $"Ruimte \"{room.Trim()}\" in {location.Trim()} is al geboekt op {date:dd-MM-yyyy} om {time:HH:mm}.");
        }
    }

    // Alleen de host wijzigt een sessie (anders 403).
    public async Task<SessionDto?> UpdateAsync(int id, UpdateSessionDto dto, int currentUserId)
    {
        var session = await _sessions.GetByIdAsync(id);
        if (session is null) return null;

        if (session.HostId != currentUserId)
            throw new ForbiddenException("Alleen de host kan deze sessie wijzigen.");

        // De nieuwe organisator moet een bevestigde deelnemer van deze sessie zijn.
        var hostIsConfirmed = (await _signUps.FindAsync(s =>
                s.SessionId == id &&
                s.MemberId == dto.HostId &&
                s.Status == SignUpStatusType.Confirmed))
            .Any();

        if (!hostIsConfirmed)
        {
            throw new ValidationFailedException(
                nameof(UpdateSessionDto.HostId),
                "De organisator moet een bevestigde deelnemer van deze sessie zijn.");
        }

        session.Title = dto.Title.Trim();
        session.Date = dto.Date;
        session.Time = dto.Time;
        session.Location = dto.Location;
        session.Room = dto.Room;
        session.ImageUrl = dto.ImageUrl;
        session.HostId = dto.HostId;
        session.Status = dto.Status;

        await _sessions.SaveChangesAsync();
        return ToDto(session);
    }

    // De host of een commissielid annuleert een sessie (anders 403). null = onbekende sessie (404).
    public async Task<SessionDto?> CancelAsync(int id, int currentUserId, bool isCommittee)
    {
        var session = await _sessions.GetByIdAsync(id);
        if (session is null) return null;

        if (session.HostId != currentUserId && !isCommittee)
            throw new ForbiddenException("Alleen de host of een commissielid kan deze sessie annuleren.");

        session.Status = StatusTypes.ARCHIVED;
        await _sessions.SaveChangesAsync();
        return ToDto(session);
    }
}


