using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IGameService
{
    Task<List<GameDto>> GetAllAsync();
    Task<GameDto?> GetByIdAsync(int id);
}
