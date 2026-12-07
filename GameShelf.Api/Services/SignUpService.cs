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

    public async Task<SignUpDto?> CreateAsync(int sessionId, int memberId)
    {
        //Get session
        var session = await _sessions.GetByIdAsync(sessionId);
        var signUps = await _signUps.GetAllAsync();
        if(session is null)
            return null;

        int playerCount = signUps.Where(s => s.SessionId == sessionId).ToList().Count;
        bool hasSpot = playerCount < session.MaxPlayers;
        var now = DateTime.UtcNow;

        SignUp signUp = new()
        {
            SessionId = sessionId,
            MemberId = memberId,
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

        _signUps.Delete(signUp);
        await _signUps.SaveChangesAsync();

        return true;
    }

    private static SignUpDto ToDto(SignUp signUp) => new()
    {
        Id = signUp.Id,
        SessionId = signUp.SessionId,
        MemberId = signUp.MemberId,
        Status = signUp.Status,
        SignedUpAt = signUp.SignedUpAt,
        ConfirmedAt = signUp.ConfirmedAt
    };
}