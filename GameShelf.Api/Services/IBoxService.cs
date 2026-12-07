using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IBoxService
{
    Task<List<BoxDto>> GetAllAsync();
    Task<BoxDto?> GetByIdAsync(int id);
    Task<BoxDto> CreateAsync(int userId, CreateBoxDto dto);
    Task<BoxDto?> UpdateAsync(int id, int userId, UpdateBoxDto dto);
    Task<bool> DeleteAsync(int id, int userId);
}
