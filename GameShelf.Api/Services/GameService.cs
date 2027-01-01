using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class GameService : IGameService
{
    private const int MinYear = 1900;

    private readonly IRepository<Game> _games;
    private readonly IRepository<CollectionRecord> _collectionRecords;

    public GameService(IRepository<Game> games, IRepository<CollectionRecord> collectionRecords)
    {
        _games = games;
        _collectionRecords = collectionRecords;
    }

    public async Task<List<GameDto>> GetAllAsync()
    {
        var games = await _games.GetAllAsync();
        var averages = (await _collectionRecords.FindAsync(record => record.Rating != null && !record.IsArchived))
            .GroupBy(record => record.GameId)
            .ToDictionary(records => records.Key, AverageRating);
        return games.Select(game => ToDto(game, averages.GetValueOrDefault(game.Id))).ToList();
    }

    public async Task<GameDto?> GetByIdAsync(int id)
    {
        var game = await _games.GetByIdAsync(id);
        if (game is null) return null;

        var rated = await _collectionRecords.FindAsync(record =>
            record.GameId == id && record.Rating != null && !record.IsArchived);
        return ToDto(game, AverageRating(rated));
    }

    public async Task<GameDto> CreateAsync(CreateGameDto dto)
    {
        await ValidateRulesAsync(dto.Title, dto.Year, dto.MinPlayers, dto.MaxPlayers, excludeId: null);

        var game = new Game
        {
            Title = dto.Title.Trim(),
            Description = dto.Description,
            Publisher = dto.Publisher,
            Year = dto.Year,
            Categories = dto.Categories,
            ImageUrl = dto.ImageUrl,
            MinPlayers = dto.MinPlayers,
            MaxPlayers = dto.MaxPlayers,
            PlayingTime = dto.PlayingTime
        };

        _games.Add(game);
        await _games.SaveChangesAsync();
        // Een nieuw spel zit nog in geen enkele collectie en heeft dus geen beoordeling.
        return ToDto(game, averageRating: null);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var game = await _games.GetByIdAsync(id);
        if (game is null) return false;

        _games.Delete(game);
        await _games.SaveChangesAsync();
        return true;
    }

    public async Task<bool> UpdateAsync(int id, UpdateGameDto dto)
    {
        var game = await _games.GetByIdAsync(id);
        if (game is null) return false;

        await ValidateRulesAsync(dto.Title, dto.Year, dto.MinPlayers, dto.MaxPlayers, excludeId: id);

        game.Title = dto.Title.Trim();
        game.Description = dto.Description;
        game.Publisher = dto.Publisher;
        game.Year = dto.Year;
        game.Categories = dto.Categories;
        game.ImageUrl = dto.ImageUrl;
        game.MinPlayers = dto.MinPlayers;
        game.MaxPlayers = dto.MaxPlayers;
        game.PlayingTime = dto.PlayingTime;

        _games.Update(game);
        await _games.SaveChangesAsync();
        return true;
    }

    // Business rules that need more than one field or the database.
    // Input-shape rules (required, length, range) live on the DTOs as attributes.
    private async Task ValidateRulesAsync(string title, int year, int minPlayers, int maxPlayers, int? excludeId)
    {
        // Upper bound moves with the calendar: games announced for next year are allowed.
        var maxYear = DateTime.UtcNow.Year + 1;
        if (year < MinYear || year > maxYear)
        {
            throw new ValidationFailedException(
                nameof(CreateGameDto.Year),
                $"Jaar moet tussen {MinYear} en {maxYear} liggen.");
        }

        if (maxPlayers < minPlayers)
        {
            throw new ValidationFailedException(
                nameof(CreateGameDto.MaxPlayers),
                "Maximum aantal spelers mag niet lager zijn dan het minimum.");
        }

        var trimmed = title.Trim();
        var games = await _games.GetAllAsync();
        var duplicate = games.Any(g =>
            g.Id != excludeId &&
            string.Equals(g.Title, trimmed, StringComparison.OrdinalIgnoreCase));

        if (duplicate)
        {
            throw new ConflictException(
                nameof(CreateGameDto.Title),
                $"Er bestaat al een spel met de titel \"{trimmed}\".");
        }
    }

    // Berekend en nergens opgeslagen, dus altijd gelijk aan de records van dit moment.
    // Average over int? geeft null als er geen beoordelingen zijn (geen 0).
    private static double? AverageRating(IEnumerable<CollectionRecord> records) =>
        records.Average(record => record.Rating);

    private static GameDto ToDto(Game game, double? averageRating) => new()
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
        AverageRating = averageRating
    };
}
