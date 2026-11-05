using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class GameService : IGameService
{
    private readonly IRepository<Game> _games;

    public GameService(IRepository<Game> games)
    {
        _games = games;
    }

    public async Task<List<GameDto>> GetAllAsync()
    {
        var games = await _games.GetAllAsync();
        return games.Select(ToDto).ToList();
    }

    public async Task<GameDto?> GetByIdAsync(int id)
    {
        var game = await _games.GetByIdAsync(id);
        return game is null ? null : ToDto(game);
    }

    private static GameDto ToDto(Game game) => new()
    {
        Id = game.Id,
        Title = game.Title,
        Description = game.Description,
        Publisher = game.Publisher,
        Year = game.Year,
        Categories = game.Categories,
        ImageUrl = game.ImageUrl,
        MinPlayers = game.MinPlayers,
        MaxPlayers = game.MaxPlayers,
        PlayingTime = game.PlayingTime,
        Rating = game.Rating
    };
}
