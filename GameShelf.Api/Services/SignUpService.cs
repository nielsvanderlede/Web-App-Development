using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class SignUpService : ISignUpService
{
    private readonly IRepository<SignUp> _signUps;
    private readonly IRepository<Session> _sessions;
    private readonly IRepository<User> _users;

    public SignUpService(IRepository<SignUp> signUps, IRepository<Session> sessions, IRepository<User> users)
    {
        _signUps = signUps;
        _sessions = sessions;
        _users = users;
    }

    public async Task<List<SignUpDto>> GetAllAsync()
    {
        var signUps = await _signUps.GetAllAsync(s => s.Game!);
        return [.. signUps.Select(ToDto)];
    }

    public async Task<SignUpDto?> GetByIdAsync(int id)
    {
        var signUp = await _signUps.GetByIdAsync(id, s => s.Game!);
        return signUp is null ? null : ToDto(signUp);
    }

    public async Task<List<SignUpDto>?> GetBySessionIdAsync(int sessionId)
    {
        var signUps = await _signUps.GetAllAsync();
        return signUps.Select(ToDto).Where(signUp => signUp.SessionId == sessionId).ToList();
    }

    public async Task<SignUpDto?> CreateAsync(int sessionId, int memberId, int? gameId)
    {
        var session = await _sessions.GetByIdAsync(sessionId);
        if (session is null)
            return null;

        // Alleen de signups van deze sessie, met Game meegeladen
        var sessionSignUps = await _signUps.FindAsync(s => s.SessionId == sessionId, s => s.Game!);

        // Voorkom dubbele inschrijving
        if (sessionSignUps.Any(s => s.MemberId == memberId))
            return null; // of gooi een exception / geef een Conflict terug

        int confirmedCount = sessionSignUps.Count(s => s.Status == SignUpStatusType.Confirmed);

        int capacity = sessionSignUps
            .Where(s => s.Status == SignUpStatusType.Confirmed && s.GameId != null)
            .Sum(s => s.Game.MaxPlayers);

        bool hasSpot = confirmedCount < capacity;
        var now = DateTime.UtcNow;

        SignUp signUp = new()
        {
            SessionId = sessionId,
            MemberId = memberId,
            GameId = gameId,
            SignedUpAt = now,
            Status = hasSpot ? SignUpStatusType.Confirmed : SignUpStatusType.Waiting,
            ConfirmedAt = hasSpot ? now : null
        };

        _signUps.Add(signUp);
        await _signUps.SaveChangesAsync();

        // Game is na Add nog niet geladen, dus opnieuw ophalen voor ToDto
        var saved = await _signUps.GetByIdAsync(signUp.Id, s => s.Game!);
        return ToDto(saved ?? signUp);
    }

    public async Task<SignUpDto?> UpdateAsync(int id, int loggedUserId, UpdateSignUpDto dto)
    {

        var signUp = await _signUps.GetByIdAsync(id);
        if (signUp is null) return null;

        var session = await _sessions.GetByIdAsync(signUp.SessionId);
        if (session is null) return null;

        var newGameId = dto.GameId is > 0 ? dto.GameId : null;

        if (signUp.MemberId == session.HostId && newGameId is null)
        {
            throw new ValidationFailedException(
                nameof(UpdateSignUpDto.GameId),
                "De organisator moet een spel meebrengen.");
        }
        if (signUp.MemberId != loggedUserId && session.HostId != loggedUserId)
        {
            throw new ForbiddenException("Je mag deze inschrijving niet aanpassen.");
        }

        signUp.Status = dto.Status;
        signUp.GameId = newGameId;
        await _signUps.SaveChangesAsync();
        return ToDto(signUp);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var signUp = await _signUps.GetByIdAsync(id);
        if (signUp is null) return false;

        bool wasConfirmed = signUp.Status == SignUpStatusType.Confirmed;
        int sessionId = signUp.SessionId;

        _signUps.Delete(signUp);

        // Alleen doorschuiven als een bevestigde deelnemer wegging
        if (wasConfirmed)
        {
            var all = await _signUps.GetAllAsync();
            var next = all
                .Where(s => s.SessionId == sessionId
                        && s.Status == SignUpStatusType.Waiting
                        && s.Id != id)
                .OrderBy(s => s.SignedUpAt)
                .FirstOrDefault();

            if (next is not null)
            {
                next.Status = SignUpStatusType.Confirmed;
                next.ConfirmedAt = DateTime.UtcNow;
            }
        }

        await _signUps.SaveChangesAsync();
        return true;
    }
    // Een spel past als er minstens MinPlayers bevestigde inschrijvingen voor dat spel zijn.
    public async Task<bool> GameFitsAsync(int sessionId, int gameId)
    {
        var signUps = await _signUps.FindAsync(
            s => s.SessionId == sessionId && s.GameId == gameId, s => s.Game!);

        var confirmed = signUps
            .Where(s => s.Status == SignUpStatusType.Confirmed)
            .ToList();

        if (confirmed.Count == 0) return false;

        return confirmed.Count >= confirmed[0].Game.MinPlayers;
    }

    private static SignUpDto ToDto(SignUp signUp) => new()
    {
        Id = signUp.Id,
        SessionId = signUp.SessionId,
        MemberId = signUp.MemberId,
        GameId = signUp.GameId,
        Status = signUp.Status,
        SignedUpAt = signUp.SignedUpAt,
        ConfirmedAt = signUp.ConfirmedAt
    };
}