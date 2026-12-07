using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ISignUpService
{
    Task<List<SignUpDto>> GetAllAsync();
    Task<SignUpDto?> GetByIdAsync(int id);
    Task<List<SignUpDto>?> GetBySessionIdAsync(int sessionId);
    Task<SignUpDto> CreateAsync(int sessionId, int MemberId);
    Task<SignUpDto?> UpdateAsync(int id, UpdateSignUpDto dto);
    Task<bool> DeleteAsync(int id);
}