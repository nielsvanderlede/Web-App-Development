using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ISessionService
{
    Task<List<SessionDto>> GetAllAsync();
    Task<SessionDto?> GetByIdAsync(int id);
    Task<SessionDto?> CreateAsync(string organisator, CreateSessionDto createSessionDto);
    Task<SessionDto?> UpdateAsync(int id, UpdateSessionDto dto);

}
