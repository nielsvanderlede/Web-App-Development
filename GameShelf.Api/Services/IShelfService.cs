using GameShelf.Api.Dtos;
using GameShelf.Api.Models;

namespace GameShelf.Api.Services;

public interface IShelfService
{
    Task<List<ShelfDto>> GetAllAsync();
    Task<ShelfDto?> GetByIdAsync(int id);
    Task<List<ShelfDto>> GetShelvesByUserIdAsync(int id);
    Task<ShelfDto> CreateAsync(CreateShelfDto dto);
    Task<ShelfDto?> UpdateAsync(int id, UpdateShelfDto dto);
    Task<bool> DeleteAsync(int id);
}
