using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IUserService
{
    Task<List<UserDto>> GetAllAsync();
    Task<UserDto?> GetByIdAsync(int id);

    Task<UserDto> CreateAsync(CreateUserDto createUserDto);
    Task<bool> UpdateAsync(int id, UpdateUserDto updateUserDto);
    Task<bool> DeleteAsync(int id);

    Task<LoginResponseDto> LoginAsync(string email, string password);
}