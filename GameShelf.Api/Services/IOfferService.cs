using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IOfferService
{
    Task<List<OfferListDto>> GetIncomingAsync(int userId);
    Task<List<OfferListDto>> GetOutgoingAsync(int userId);
    Task<OfferDto> CreateAsync(int wishId, CreateOfferDto dto);
    Task<OfferDto?> AcceptAsync(int wishId, int offerId, int currentUserId);
}
