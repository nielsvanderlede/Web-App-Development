using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ILoanRequestService
{
    Task<List<LoanRequestDto>> GetByUserIdAsync(int userId, int currentUserId);
    Task<LoanRequestDto?> CreateAsync(int boxId, int userId);
}
