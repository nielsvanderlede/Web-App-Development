using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface IOfferService
{
    Task<OfferDto> CreateAsync(int wishId, CreateOfferDto dto);
    Task<OfferDto?> AcceptAsync(int wishId, int offerId, int currentUserId);
}
