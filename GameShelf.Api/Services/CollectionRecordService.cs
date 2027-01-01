using GameShelf.Api.Controllers;
using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class CollectionRecordService : ICollectionRecordService
{
    private readonly IRepository<CollectionRecord> _collectionRecords;
    private readonly IRepository<Shelf> _shelves;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;

    public CollectionRecordService(IRepository<CollectionRecord> collectionRecords, IRepository<Shelf> shelves,
        IRepository<Game> games, IRepository<User> users)
    {
        _collectionRecords = collectionRecords;
        _shelves = shelves;
        _games = games;
        _users = users;
    }

    public async Task<CollectionRecordDto?> GetByIdAsync(int id)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id, collectionRecord => collectionRecord.Shelf!);
        return collectionRecord is null ? null : ToDto(collectionRecord);
    }

    public async Task<List<CollectionRecordDto>> GetMine(int userId)
    {
        var collectionRecords = await _collectionRecords.FindAsync(collectionRecord => collectionRecord.UserId == userId, collectionRecord => collectionRecord.Shelf!);
        return collectionRecords.Select(ToDto).ToList();
    }

    public async Task<CollectionRecordDto> CreateAsync(int userId, CreateCollectionRecordDto dto)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        if (await _users.GetByIdAsync(userId) is null)
            throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        if (await _games.GetByIdAsync(dto.GameId) is null)
            throw new ValidationFailedException(nameof(dto.GameId), "Dit spel bestaat niet.");

        Shelf? shelf = null;
        if (dto.ShelfId is not null)
        {
            shelf = await _shelves.GetByIdAsync(dto.ShelfId.Value);
            if (shelf is null || shelf.UserId != userId)
                throw new ValidationFailedException(nameof(dto.ShelfId), "Kies een van je eigen planken.");
        }

        var collectionRecord = new CollectionRecord
        {
            UserId = userId,
            GameId = dto.GameId,
            Shelf = shelf,
            Condition = dto.Condition ?? Condition.NEW,
            Status = Status.NotPlayed,
            NumberOfPlays = 0,
            // Note is verplicht in de database; geen notitie = lege tekst.
            Note = dto.Note?.Trim() ?? string.Empty
        };
        await AddUniqueAsync(collectionRecord, "Dit spel zit al in je collectie.");
        return ToDto(collectionRecord);
    }

    // null = onbekend record (404).
    public async Task<CollectionRecordDto?> UpdateAsync(int id, int userId, UpdateCollectionRecordDto dto)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id, collectionRecord => collectionRecord.Shelf!);
        if (collectionRecord is null) return null;
        if (collectionRecord.UserId != userId)
            throw new ForbiddenException("Alleen de eigenaar mag dit record wijzigen.");

        collectionRecord.Status = dto.Status!.Value;
        collectionRecord.Rating = dto.Rating;
        collectionRecord.Note = dto.Note?.Trim() ?? string.Empty;

        await _collectionRecords.SaveChangesAsync();
        return ToDto(collectionRecord);
    }

    public async Task<bool> DeleteAsync(int id, int userId)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        if (collectionRecord is null) return false;
        if (collectionRecord.UserId != userId)
            throw new ForbiddenException("Alleen de eigenaar mag dit record verwijderen.");

        _collectionRecords.Delete(collectionRecord);
        await _collectionRecords.SaveChangesAsync();

        return true;
    }

    // Een lid heeft een spel maar één keer in de collectie (anders 409).
    private async Task AddUniqueAsync(CollectionRecord collectionRecord, string duplicateMessage)
    {
        var existing = await _collectionRecords.FindAsync(other =>
            other.UserId == collectionRecord.UserId && other.GameId == collectionRecord.GameId);
        if (existing.Count > 0)
            throw new ConflictException(nameof(CollectionRecord.GameId), duplicateMessage);

        _collectionRecords.Add(collectionRecord);
        try
        {
            await _collectionRecords.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 })
        {
            // Twee gelijktijdige verzoeken: de unieke index houdt de tweede tegen.
            throw new ConflictException(nameof(CollectionRecord.GameId), duplicateMessage);
        }
    }

    // De uitleenlijst (#114): alle collection records die niet gearchiveerd zijn, van alle leden, op titel.
    public async Task<List<LendingBoxDto>> GetLendingListAsync()
    {
        var collectionRecords = await _collectionRecords.FindAsync(collectionRecord => !collectionRecord.IsArchived);
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        return collectionRecords
            // GameId is geen foreign key: sla een doos over waarvan het spel verwijderd is, in plaats van een 500.
            .Where(collectionRecord => games.ContainsKey(collectionRecord.GameId))
            .Select(collectionRecord => ToLendingBoxDto(collectionRecord, games[collectionRecord.GameId], users[collectionRecord.UserId]))
            .OrderBy(box => box.Game.Title)
            .ThenBy(box => box.Id)
            .ToList();
    }

    // Een doos aanbieden: een nieuw collection record op een eigen plank. De eigenaar komt uit het token.
    public async Task<LendingBoxDto> CreateLendingBoxAsync(int ownerId, CreateLendingBoxDto dto)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        var owner = await _users.GetByIdAsync(ownerId)
            ?? throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        var game = await _games.GetByIdAsync(dto.GameId)
            ?? throw new ValidationFailedException(nameof(CreateLendingBoxDto.GameId), "Dit spel bestaat niet.");

        var shelf = await _shelves.GetByIdAsync(dto.ShelfId);
        if (shelf is null || shelf.UserId != ownerId)
            throw new ValidationFailedException(nameof(CreateLendingBoxDto.ShelfId), "Kies een van je eigen planken.");

        var collectionRecord = new CollectionRecord
        {
            UserId = ownerId,
            GameId = game.Id,
            ShelfId = shelf.Id,
            Condition = dto.Condition!.Value,
            Status = Status.NotPlayed,
            NumberOfPlays = 0,
            // Note is verplicht in de database; geen notitie = lege tekst.
            Note = dto.Note?.Trim() ?? string.Empty,
            IsArchived = false
        };
        // Elk collection record staat al op de uitleenlijst, dus een spel dat je al hebt kun je niet nog eens aanbieden.
        await AddUniqueAsync(collectionRecord, "Dit spel zit al in je collectie en staat dus al op de uitleenlijst.");

        return ToLendingBoxDto(collectionRecord, game, owner);
    }

    // Van de eigenaar alleen id en naam (geen e-mail).
    private static LendingBoxDto ToLendingBoxDto(CollectionRecord collectionRecord, Game game, User owner) => new()
    {
        Id = collectionRecord.Id,
        Game = new LendingGameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = owner.Id, Name = owner.Name },
        Condition = collectionRecord.Condition,
        Note = collectionRecord.Note
    };

    private static CollectionRecordDto ToDto(CollectionRecord collectionRecord) => new()
    {
        Id = collectionRecord.Id,
        UserId = collectionRecord.UserId,
        GameId = collectionRecord.GameId,
        Shelf = ShelfService.ToCollectionRecordShelfDto(collectionRecord.Shelf),
        Condition = collectionRecord.Condition,
        Status = collectionRecord.Status,
        NumberOfPlays = collectionRecord.NumberOfPlays,
        Rating = collectionRecord.Rating,
        Note = collectionRecord.Note
    };

    public static CollectionRecordListDto ToCollectionRecordListDto(CollectionRecord collectionRecord) => new()
    {
        Id = collectionRecord.Id,
        UserId = collectionRecord.UserId,
        GameId = collectionRecord.GameId,
        Condition = collectionRecord.Condition,
        Status = collectionRecord.Status,
        NumberOfPlays = collectionRecord.NumberOfPlays,
        Rating = collectionRecord.Rating,
        Note = collectionRecord.Note
    };
}