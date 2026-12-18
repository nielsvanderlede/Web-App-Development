using System.Linq.Expressions;
using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;

namespace GameShelf.Api.Tests;

public class SignUpTests
{
    private const int SessionId = 1;

    [Fact]
    public async Task GameDoesNotFitWithThreeConfirmedSignUps()
    {
        var game = CreateGame(minPlayers: 4);
        var service = CreateService(
            SignUp(1, game, SignUpStatusType.Confirmed),
            SignUp(2, game, SignUpStatusType.Confirmed),
            SignUp(3, game, SignUpStatusType.Confirmed));

        Assert.False(await service.GameFitsAsync(SessionId, game.Id));
    }

    [Fact]
    public async Task GameFitsWhenFourthSignUpIsConfirmed()
    {
        var game = CreateGame(minPlayers: 4);
        var service = CreateService(
            SignUp(1, game, SignUpStatusType.Confirmed),
            SignUp(2, game, SignUpStatusType.Confirmed),
            SignUp(3, game, SignUpStatusType.Confirmed),
            SignUp(4, game, SignUpStatusType.Waiting));

        // Nog maar drie bevestigd
        Assert.False(await service.GameFitsAsync(SessionId, game.Id));

        // De vierde wordt bevestigd
        await service.UpdateAsync(4, new UpdateSignUpDto { Status = SignUpStatusType.Confirmed });

        Assert.True(await service.GameFitsAsync(SessionId, game.Id));
    }

    [Fact]
    public async Task WaitingSignUpsDoNotCountTowardsMinimum()
    {
        var game = CreateGame(minPlayers: 4);
        var service = CreateService(
            SignUp(1, game, SignUpStatusType.Confirmed),
            SignUp(2, game, SignUpStatusType.Confirmed),
            SignUp(3, game, SignUpStatusType.Waiting),
            SignUp(4, game, SignUpStatusType.Waiting));

        Assert.False(await service.GameFitsAsync(SessionId, game.Id));
    }

    // --- helpers ---

    private static Game CreateGame(int minPlayers) =>
        new() { Id = 10, Title = "Catan", MinPlayers = minPlayers, MaxPlayers = 6 };

    private static SignUp SignUp(int id, Game game, SignUpStatusType status) => new()
    {
        Id = id,
        SessionId = SessionId,
        MemberId = id,
        GameId = game.Id,
        Game = game,
        Status = status,
        SignedUpAt = DateTime.UtcNow
    };

    private static SignUpService CreateService(params SignUp[] signUps) =>
        new(new FakeRepository<SignUp>(signUps), new FakeRepository<Session>());

    private sealed class FakeRepository<T> : IRepository<T> where T : class, IEntity
    {
        private readonly List<T> _items;

        public FakeRepository(IEnumerable<T>? items = null) =>
            _items = items?.ToList() ?? [];

        public Task<List<T>> GetAllAsync(params Expression<Func<T, object>>[] includes) =>
            Task.FromResult(_items.ToList());

        public Task<T?> GetByIdAsync(int id, params Expression<Func<T, object>>[] includes) =>
            Task.FromResult(_items.FirstOrDefault(i => i.Id == id));

        public Task<List<T>> FindAsync(Expression<Func<T, bool>> predicate,
            params Expression<Func<T, object>>[] includes) =>
            Task.FromResult(_items.Where(predicate.Compile()).ToList());

        public void Add(T entity) => _items.Add(entity);
        public void Update(T entity) { }
        public void Delete(T entity) => _items.Remove(entity);
        public Task<int> SaveChangesAsync() => Task.FromResult(0);
    }
}