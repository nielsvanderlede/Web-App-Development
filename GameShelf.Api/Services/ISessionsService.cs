using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ISessionService
{
    Task<List<SessionDto>> GetAllAsync();
    Task<SessionDto?> GetByIdAsync(int id);
    Task<CreateSessionDto?> CreateAsync(CreateSessionDto createSessionDto);
}
