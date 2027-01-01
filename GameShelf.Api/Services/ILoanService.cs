using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ILoanService
{
    Task<LoanDto?> StartAsync(int requestId, int currentUserId, DateOnly dueDate);
}
