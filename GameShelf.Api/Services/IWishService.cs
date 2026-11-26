using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IWishService
{
    Task<List<WishDto>> GetAllAsync(int userId);
    Task<WishDto?> GetByIdAsync(int id, int userId);
    Task<WishDto> CreateAsync(CreateWishDto dto);
}
