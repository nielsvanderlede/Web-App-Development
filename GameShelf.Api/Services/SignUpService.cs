using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class SignUpService : ISignUpService
{
    private readonly IRepository<SignUp> _signUps;
    private readonly IRepository<Session> _sessions;

    public SignUpService(IRepository<SignUp> signUps, IRepository<Session> sessions)
    {
        _signUps = signUps;
        _sessions = sessions;
    }

    public async Task<List<SignUpDto>> GetAllAsync()
    {
        var signUps = await _signUps.GetAllAsync();
        return [.. signUps.Select(ToDto)];
    }

    public async Task<SignUpDto?> GetByIdAsync(int id)
    {
        var signUp = await _signUps.GetByIdAsync(id);
        return signUp is null ? null : ToDto(signUp);
    }

    public async Task<List<SignUpDto>?> GetBySessionIdAsync(int sessionId)
    {
        var signUps = await _signUps.GetAllAsync();
        return signUps.Select(ToDto).Where(signUp => signUp.SessionId == sessionId).ToList();
    }

    public async Task<SignUpDto?> CreateAsync(int sessionId, int memberId, int gameId)
    {
        var session = await _sessions.GetByIdAsync(sessionId);
        if (session is null)
            return null;

        var signUps = await _signUps.GetAllAsync();
        var sessionSignUps = signUps.Where(s => s.SessionId == sessionId).ToList();

        // Voorkom dubbele inschrijving
        if (sessionSignUps.Any(s => s.MemberId == memberId))
            return null; // of gooi een exception / geef een Conflict terug

        int confirmedCount = sessionSignUps.Count(s => s.Status == SignUpStatusType.Confirmed);
        // TODO: correct berekenen
        // bool hasSpot = confirmedCount < session.Capacity;
        bool hasSpot = true;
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

        return ToDto(signUp);
    }

    public async Task<SignUpDto?> UpdateAsync(int id, UpdateSignUpDto dto)
    {
        var signUp = await _signUps.GetByIdAsync(id);
        if (signUp is null) return null;

        signUp.Status = dto.Status;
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