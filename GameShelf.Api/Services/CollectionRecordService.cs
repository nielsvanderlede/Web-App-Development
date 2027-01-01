using GameShelf.Api.Controllers;
using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class CollectionRecordService : ICollectionRecordService
{
    private readonly IRepository<CollectionRecord> _collectionRecords;
    private readonly IRepository<Shelf> _shelves;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;
    private readonly IRepository<Loan> _loans;

    public CollectionRecordService(IRepository<CollectionRecord> collectionRecords, IRepository<Shelf> shelves,
        IRepository<Game> games, IRepository<User> users, IRepository<Loan> loans)
    {
        _collectionRecords = collectionRecords;
        _shelves = shelves;
        _games = games;
        _users = users;
        _loans = loans;
    }

    public async Task<List<CollectionRecordDto>> GetAllAsync()
    {
        var collectionRecords = await _collectionRecords.GetAllAsync();
        return collectionRecords.Select(ToDto).ToList();
    }

    public async Task<CollectionRecordDto?> GetByIdAsync(int id)
    {
        var collectionRecord = await _collectionRecords.FindAsync(collectionRecord => collectionRecord.Id == id, collectionRecord => collectionRecord.Shelf);
        return collectionRecord is null ? null : ToDto(collectionRecord[0]);
    }

    public async Task<List<CollectionRecordDto>> GetMine(int userId)
    {
        var collectionRecords = await _collectionRecords.FindAsync(collectionRecord => collectionRecord.UserId == userId, collectionRecord => collectionRecord.Shelf);
        return collectionRecords.Select(ToDto).ToList();
    }

    public async Task<CollectionRecordDto?> CreateAsync(CreateCollectionRecordDto dto)
    {
        var shelf = await _shelves.FindAsync(shelf => shelf.Id == dto.ShelfId);

        var collectionRecord = new CollectionRecord
        {
            UserId = dto.UserId,
            GameId = dto.GameId,
            ShelfId = dto.ShelfId,
            Shelf = shelf[0],
            Condition = (Condition)dto.Condition,
            Status = (Status)dto.Status,
            NumberOfPlays = dto.NumberOfPlays,
            Note = dto.Note,
            IsArchived = false
        };

        _collectionRecords.Add(collectionRecord);
        await _collectionRecords.SaveChangesAsync();
        return ToDto(collectionRecord);
    }

    public async Task<CollectionRecordDto?> UpdateAsync(int id, UpdateCollectionRecordDto dto)
    {
        var collectionRecords = await _collectionRecords.FindAsync(collectionRecord => collectionRecord.Id == id, collectionRecord => collectionRecord.Shelf);
        var collectionRecord = collectionRecords[0];
        if (collectionRecord is null) return null;

        collectionRecord.UserId = dto.UserId;
        collectionRecord.GameId = dto.GameId;
        collectionRecord.ShelfId = dto.ShelfId;
        collectionRecord.Condition = dto.Condition;
        collectionRecord.Status = dto.Status;
        collectionRecord.NumberOfPlays = dto.NumberOfPlays;
        collectionRecord.Note = dto.Note;

        await _collectionRecords.SaveChangesAsync();
        return ToDto(collectionRecord);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        if (collectionRecord is null) return false;

        _collectionRecords.Delete(collectionRecord);
        await _collectionRecords.SaveChangesAsync();

        return true;
    }

    // De uitleenlijst (#114): alle collection records die niet gearchiveerd zijn, van alle leden, op titel.
    public async Task<List<LendingBoxDto>> GetLendingListAsync()
    {
        var collectionRecords = await _collectionRecords.FindAsync(collectionRecord => !collectionRecord.IsArchived);
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        var lentIds = (await _loans.FindAsync(loan => loan.ReturnedOn == null)).Select(loan => loan.CollectionRecordId).ToHashSet();
        return collectionRecords
            // GameId is geen foreign key: sla een doos over waarvan het spel verwijderd is, in plaats van een 500.
            .Where(collectionRecord => games.ContainsKey(collectionRecord.GameId))
            .Select(collectionRecord => ToLendingBoxDto(collectionRecord, games[collectionRecord.GameId], users[collectionRecord.UserId], isAvailable: !lentIds.Contains(collectionRecord.Id)))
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
            Status = Status.NOT_PLAYED,
            NumberOfPlays = 0,
            // Note is verplicht in de database; geen notitie = lege tekst.
            Note = dto.Note?.Trim() ?? string.Empty,
            IsArchived = false
        };
        _collectionRecords.Add(collectionRecord);
        await _collectionRecords.SaveChangesAsync();

        return ToLendingBoxDto(collectionRecord, game, owner, isAvailable: true);
    }

    // Van de eigenaar alleen id en naam (geen e-mail).
    private static LendingBoxDto ToLendingBoxDto(CollectionRecord collectionRecord, Game game, User owner, bool isAvailable) => new()
    {
        Id = collectionRecord.Id,
        Game = new LendingGameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = owner.Id, Name = owner.Name },
        Condition = collectionRecord.Condition,
        Note = collectionRecord.Note,
        IsAvailable = isAvailable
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
        Note = collectionRecord.Note
    };
}