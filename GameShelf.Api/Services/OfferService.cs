using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class OfferService : IOfferService
{
    private readonly IRepository<Offer> _offers;
    private readonly IRepository<Wish> _wishes;
    private readonly IRepository<User> _users;
    private readonly IRepository<Game> _games;

    public OfferService(IRepository<Offer> offers, IRepository<Wish> wishes,
        IRepository<User> users, IRepository<Game> games)
    {
        _offers = offers;
        _wishes = wishes;
        _users = users;
        _games = games;
    }

    public async Task<OfferDto> CreateAsync(int wishId, CreateOfferDto dto)
    {
        var wish = await _wishes.GetByIdAsync(wishId);
        if (wish is null)
            throw new ValidationFailedException(nameof(wishId), "Wens bestaat niet.");
        if (!wish.IsOpen)
            throw new ValidationFailedException(nameof(wishId), "Deze wens is vervuld.");
        if (wish.UserId == dto.MakerId)
            throw new ValidationFailedException(nameof(dto.MakerId), "Je kunt geen aanbod doen op je eigen wens.");
        if (await _users.GetByIdAsync(dto.MakerId) is null)
            throw new ValidationFailedException(nameof(dto.MakerId), "Gebruiker bestaat niet.");
        if (await _games.GetByIdAsync(dto.RequestedGameId) is null)
            throw new ValidationFailedException(nameof(dto.RequestedGameId), "Spel bestaat niet.");

        var offer = new Offer
        {
            WishId = wishId,
            MakerId = dto.MakerId,
            RequestedGameId = dto.RequestedGameId,
            OfferedOn = DateOnly.FromDateTime(DateTime.Today),
            Status = OfferStatus.Open
        };
        _offers.Add(offer);
        await _offers.SaveChangesAsync();

        return new OfferDto
        {
            Id = offer.Id,
            WishId = offer.WishId,
            MakerId = offer.MakerId,
            RequestedGameId = offer.RequestedGameId,
            OfferedOn = offer.OfferedOn,
            Status = offer.Status
        };
    }
}
