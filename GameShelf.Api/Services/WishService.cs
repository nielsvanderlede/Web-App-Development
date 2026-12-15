using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class WishService : IWishService
{
    private readonly IRepository<Wish> _wishes;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;
    private readonly IRepository<Offer> _offers;

    public WishService(IRepository<Wish> wishes, IRepository<Game> games, IRepository<User> users,
        IRepository<Offer> offers)
    {
        _wishes = wishes;
        _games = games;
        _users = users;
        _offers = offers;
    }

    public async Task<List<WishDto>> GetAllAsync()
    {
        var wishes = await _wishes.GetAllAsync();
        var games = await _games.GetAllAsync();
        return wishes.Join(games, wish => wish.GameId, game => game.Id, ToDto)
            .ToList();
    }

    public async Task<List<WishDto>> GetMyWishlistAsync(int userId)
    {
        var wishes = await _wishes.GetAllAsync();
        var games = await _games.GetAllAsync();
        var offers = await _offers.GetAllAsync();
        var result = wishes.Where(wish => wish.UserId == userId)
            .OrderBy(wish => wish.Priority)
            .Join(games, wish => wish.GameId, game => game.Id, ToDto)
            .ToList();

        foreach (var wish in result)
        {
            wish.OpenOfferCount = offers.Count(offer =>
                offer.WishId == wish.Id && offer.Status == OfferStatus.Open);
        }

        return result;
    }

    public async Task<List<WishDto>> GetWishesByUserIdAsync(int userId)
    {
        var wishes = await _wishes.GetAllAsync();
        var games = await _games.GetAllAsync();
        return wishes.Where(wish => wish.UserId == userId && wish.IsOpen)
            .OrderBy(wish => wish.Priority)
            .Join(games, wish => wish.GameId, game => game.Id, ToDto)
            .ToList();
    }

    public async Task<WishDto?> GetByIdAsync(int id)
    {
        var wish = await _wishes.GetByIdAsync(id);
        if (wish is null) return null;
        var game = await _games.GetByIdAsync(wish.GameId);
        return game is null ? null : ToDto(wish, game);
    }

    public async Task<WishDto> CreateAsync(int userId, CreateWishDto dto)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        if (await _users.GetByIdAsync(userId) is null)
            throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        var game = await _games.GetByIdAsync(dto.GameId);
        if (game is null)
            throw new ValidationFailedException(nameof(dto.GameId), "Spel bestaat niet.");

        if ((await _wishes.GetAllAsync()).Any(wish => wish.UserId == userId && wish.GameId == dto.GameId && wish.IsOpen))
            throw new ConflictException(nameof(dto.GameId), "Dit spel staat al open op je verlanglijst.");

        var wish = new Wish
        {
            UserId = userId,
            GameId = dto.GameId,
            Priority = dto.Priority!.Value,
            Condition = dto.Condition!.Value,
            Edition = dto.Edition!.Value,
            IsOpen = true
        };
        _wishes.Add(wish);
        try
        {
            await _wishes.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 })
        {
            throw new ConflictException(nameof(dto.GameId), "Dit spel staat al open op je verlanglijst.");
        }
        return ToDto(wish, game);
    }

    public async Task<bool> DeleteAsync(int id, int userId)
    {
        var wish = await _wishes.GetByIdAsync(id);
        if (wish is null) return false;
        if (wish.UserId != userId)
            throw new ForbiddenException("Alleen de eigenaar mag deze wens verwijderen.");

        _wishes.Delete(wish);
        await _wishes.SaveChangesAsync();
        return true;
    }

    //wens met titel en afbeelding uit spelentabel voor de frontend.
    private static WishDto ToDto(Wish wish, Game game) => new()
    {
        Id = wish.Id,
        GameId = wish.GameId,
        Title = game.Title,
        ImageUrl = game.ImageUrl,
        Priority = wish.Priority,
        Condition = wish.Condition,
        Edition = wish.Edition,
        IsOpen = wish.IsOpen
    };
}
