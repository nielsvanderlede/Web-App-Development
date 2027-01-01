using GameShelf.Api.Data;
using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Tests;

// De beoordeling van een spel is het gemiddelde van de collectie-records (#111).
// Draait op een echte SQLite-database in het geheugen, zodat ook de query zelf getest wordt.
public sealed class GameRatingTests : IDisposable
{
    private const int CatanId = 1;
    private const int RootId = 2;

    private readonly SqliteConnection _connection = new("Data Source=:memory:");
    private readonly AppDbContext _context;

    public GameRatingTests()
    {
        _connection.Open();
        _context = new AppDbContext(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_connection).Options);
        _context.Database.EnsureCreated();

        _context.Games.AddRange(
            new Game { Id = CatanId, Title = "Catan" },
            new Game { Id = RootId, Title = "Root" });
        _context.Users.AddRange(Enumerable.Range(1, 3).Select(id => new User
        {
            Id = id, Name = $"Lid {id}", Email = $"lid{id}@test.nl", Password = "x", Role = Roles.Member
        }));
        _context.SaveChanges();
    }

    [Fact]
    public async Task AverageIsNotRoundedToWholeStars()
    {
        AddRecord(userId: 1, CatanId, rating: 5);
        AddRecord(userId: 2, CatanId, rating: 4);

        Assert.Equal(4.5, await AverageOf(CatanId));
    }

    [Fact]
    public async Task RecordsWithoutRatingDoNotCount()
    {
        AddRecord(userId: 1, CatanId, rating: 4);
        AddRecord(userId: 2, CatanId, rating: null);

        Assert.Equal(4, await AverageOf(CatanId));
    }

    [Fact]
    public async Task GameWithoutRatingsHasNoAverage()
    {
        AddRecord(userId: 1, CatanId, rating: null);

        Assert.Null(await AverageOf(CatanId));
    }

    [Fact]
    public async Task ArchivedRecordsDoNotCount()
    {
        AddRecord(userId: 1, CatanId, rating: 5);
        AddRecord(userId: 2, CatanId, rating: 1, isArchived: true);

        Assert.Equal(5, await AverageOf(CatanId));
    }

    [Fact]
    public async Task ListGivesEveryGameItsOwnAverage()
    {
        AddRecord(userId: 1, CatanId, rating: 2);
        AddRecord(userId: 2, CatanId, rating: 3);
        AddRecord(userId: 1, RootId, rating: 5);

        var games = await CreateService().GetAllAsync();

        Assert.Equal(2.5, games.Single(game => game.Id == CatanId).AverageRating);
        Assert.Equal(5, games.Single(game => game.Id == RootId).AverageRating);
    }

    [Fact]
    public async Task AverageFollowsChangedAndDeletedRecords()
    {
        AddRecord(userId: 1, CatanId, rating: 5);
        var other = AddRecord(userId: 2, CatanId, rating: 1);
        Assert.Equal(3, await AverageOf(CatanId));

        other.Rating = 3;
        _context.SaveChanges();
        Assert.Equal(4, await AverageOf(CatanId));

        _context.CollectionRecords.Remove(other);
        _context.SaveChanges();
        Assert.Equal(5, await AverageOf(CatanId));
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
    }

    // --- helpers ---

    private GameService CreateService() =>
        new(new Repository<Game>(_context), new Repository<CollectionRecord>(_context));

    private async Task<double?> AverageOf(int gameId) =>
        (await CreateService().GetByIdAsync(gameId))!.AverageRating;

    private CollectionRecord AddRecord(int userId, int gameId, int? rating, bool isArchived = false)
    {
        var record = new CollectionRecord
        {
            UserId = userId, GameId = gameId, Rating = rating, IsArchived = isArchived, Note = string.Empty
        };
        _context.CollectionRecords.Add(record);
        _context.SaveChanges();
        return record;
    }
}
