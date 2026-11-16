using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IshelfService
{
    Task<List<ShelfDto>> GetAllAsync();
    Task<ShelfDto?> GetByIdAsync(int id);
}
