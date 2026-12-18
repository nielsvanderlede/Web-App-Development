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
    private readonly ClubRules _clubRules;
    private readonly IClock _clock;

    public OfferService(IRepository<Offer> offers, IRepository<Wish> wishes,
        IRepository<User> users, IRepository<Game> games, ClubRules clubRules, IClock clock)
    {
        _offers = offers;
        _wishes = wishes;
        _users = users;
        _games = games;
        _clubRules = clubRules;
        _clock = clock;
    }

    public async Task<List<OfferListDto>> GetIncomingAsync(int userId)
    {
        var offers = await _offers.FindAsync(offer => offer.Wish.UserId == userId,
            offer => offer.Wish.Game, offer => offer.Maker, offer => offer.RequestedGame);

        return offers.Select(offer => ToListDto(offer, offer.Maker)).ToList();
    }

    public async Task<List<OfferListDto>> GetOutgoingAsync(int userId)
    {
        var offers = await _offers.FindAsync(offer => offer.MakerId == userId,
            offer => offer.Wish.Game, offer => offer.Wish.User, offer => offer.RequestedGame);

        return offers.Select(offer => ToListDto(offer, offer.Wish.User)).ToList();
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
            OfferedOn = _clock.Today,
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
            Status = offer.Status,
            IsValid = _clubRules.IsOfferValid(offer.OfferedOn, _clock.Today)
        };
    }

    public async Task<OfferDto?> AcceptAsync(int wishId, int offerId, int currentUserId)
    {
        var offer = await _offers.GetByIdAsync(offerId);
        if (offer is null || offer.WishId != wishId) return null;

        var wish = await _wishes.GetByIdAsync(wishId);
        if (wish is null) return null;
        if (wish.UserId != currentUserId)
            throw new ForbiddenException("Alleen de eigenaar van de wens kan een aanbod accepteren.");
        if (offer.Status != OfferStatus.Open || !wish.IsOpen)
            throw new ValidationFailedException(nameof(offerId), "Dit aanbod kan niet meer worden geaccepteerd.");

        // Controleer de geldigheid op het moment van accepteren, voordat iets wordt opgeslagen.
        if (!_clubRules.IsOfferValid(offer.OfferedOn, _clock.Today))
            throw new ValidationFailedException(nameof(offerId), "Dit aanbod is verlopen.");

        offer.Status = OfferStatus.Accepted;
        wish.IsOpen = false;
        await _offers.SaveChangesAsync();

        return new OfferDto
        {
            Id = offer.Id,
            WishId = offer.WishId,
            MakerId = offer.MakerId,
            RequestedGameId = offer.RequestedGameId,
            OfferedOn = offer.OfferedOn,
            Status = offer.Status,
            IsValid = _clubRules.IsOfferValid(offer.OfferedOn, _clock.Today)
        };
    }

    // Andere partij: maker bij inkomend, eigenaar van de wens bij uitgaand.
    private OfferListDto ToListDto(Offer offer, User otherParty) => new()
    {
        Id = offer.Id,
        WishId = offer.WishId,
        OtherParty = new OfferPartyDto { Id = otherParty.Id, Name = otherParty.Name },
        // Het aangeboden spel is het spel op de wens.
        OfferedGame = ToGameDto(offer.Wish.Game),
        RequestedGame = ToGameDto(offer.RequestedGame),
        OfferedOn = offer.OfferedOn,
        Status = offer.Status,
        IsValid = _clubRules.IsOfferValid(offer.OfferedOn, _clock.Today)
    };

    private static OfferGameDto ToGameDto(Game game) => new()
    {
        Id = game.Id,
        Title = game.Title,
        ImageUrl = game.ImageUrl
    };
}
