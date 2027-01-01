using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ISessionService
{
    Task<List<SessionDto>> GetAllAsync();
    Task<SessionDto?> GetByIdAsync(int id);
    Task<SessionDto?> CreateAsync(CreateSessionDto createSessionDto, int organisatorId);
    Task<SessionDto?> UpdateAsync(int id, UpdateSessionDto dto, int currentUserId);
    Task<SessionDto?> CancelAsync(int id, int currentUserId, bool isCommittee);

}
