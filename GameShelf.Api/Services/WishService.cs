using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class WishService : IWishService
{
    private readonly IRepository<Wish> _wishes;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;

    public WishService(IRepository<Wish> wishes, IRepository<Game> games, IRepository<User> users)
    {
        _wishes = wishes;
        _games = games;
        _users = users;
    }

    public async Task<List<WishDto>> GetAllAsync(int userId)
    {
        //kopelt wensen  via GameId aan spellemen en filtert op userId
        var wishes = await _wishes.GetAllAsync();
        var games = await _games.GetAllAsync();
        return wishes.Where(w => w.UserId == userId)
            .Select(w => ToDto(w, games.First(g => g.Id == w.GameId)))
            .ToList();
    }

    public async Task<WishDto?> GetByIdAsync(int id, int userId)
    {
        var wish = await _wishes.GetByIdAsync(id);
        if (wish is null || wish.UserId != userId) return null;
        var game = await _games.GetByIdAsync(wish.GameId);
        return game is null ? null : ToDto(wish, game);
    }

    public async Task<WishDto> CreateAsync(CreateWishDto dto)
    {
        if (await _users.GetByIdAsync(dto.UserId) is null)
            throw new ValidationFailedException(nameof(dto.UserId), "Gebruiker bestaat niet.");

        var game = await _games.GetByIdAsync(dto.GameId);
        if (game is null)
            throw new ValidationFailedException(nameof(dto.GameId), "Spel bestaat niet.");

        if (dto.Priority is not ("high" or "normal" or "low"))
            throw new ValidationFailedException(nameof(dto.Priority), "Kies een geldige prioriteit.");

        if (string.IsNullOrWhiteSpace(dto.Condition) || string.IsNullOrWhiteSpace(dto.Edition))
            throw new ValidationFailedException(nameof(dto.Condition), "Staat en editie zijn verplicht.");

        var wish = new Wish
        {
            UserId = dto.UserId,
            GameId = dto.GameId,
            Priority = dto.Priority,
            Condition = dto.Condition,
            Edition = dto.Edition
        };
        _wishes.Add(wish);
        await _wishes.SaveChangesAsync();
        return ToDto(wish, game);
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
        Offers = wish.Offers
    };
}
