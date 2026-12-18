using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ISignUpService
{
    Task<List<SignUpDto>> GetAllAsync();
    Task<SignUpDto?> GetByIdAsync(int id);
    Task<List<SignUpDto>?> GetBySessionIdAsync(int sessionId);
    Task<SignUpDto> CreateAsync(int sessionId, int memberId, int? gameId);
    Task<SignUpDto?> UpdateAsync(int id, int loggedUserId, UpdateSignUpDto dto);
    Task<bool> DeleteAsync(int id);
    Task<bool> GameFitsAsync(int sessionId, int gameId);
}