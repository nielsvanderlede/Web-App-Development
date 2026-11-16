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
}