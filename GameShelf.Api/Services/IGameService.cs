using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IGameService
{
    Task<List<GameDto>> GetAllAsync();
    Task<GameDto?> GetByIdAsync(int id);
    Task<GameDto> CreateAsync(CreateGameDto createGameDto);
    Task<bool> DeleteAsync(int id);
    Task<bool> UpdateAsync(int id, UpdateGameDto updateGameDto);
}
