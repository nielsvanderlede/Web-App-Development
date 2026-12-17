using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ILoanRequestService
{
    Task<List<LoanRequestDto>> GetByUserIdAsync(int userId, int currentUserId);
    Task<LoanRequestDto?> CreateAsync(int boxId, int userId);
    Task<List<IncomingLoanRequestDto>> GetIncomingAsync(int ownerId);
    Task<IncomingLoanRequestDto?> ApproveAsync(int requestId, int currentUserId);
    Task<IncomingLoanRequestDto?> RejectAsync(int requestId, int currentUserId);
}
