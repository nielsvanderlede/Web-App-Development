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

    public CollectionRecordService(IRepository<CollectionRecord> collectionRecords, IRepository<Shelf> shelves)
    {
        _collectionRecords = collectionRecords;
        _shelves = shelves;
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