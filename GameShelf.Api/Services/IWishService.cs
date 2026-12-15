using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IWishService
{
    Task<List<WishDto>> GetAllAsync();
    Task<List<WishDto>> GetMyWishlistAsync(int userId);
    Task<List<WishDto>> GetWishesByUserIdAsync(int userId);
    Task<WishDto?> GetByIdAsync(int id);
    Task<WishDto> CreateAsync(int userId, CreateWishDto dto);
    Task<bool> DeleteAsync(int id, int userId);
}
