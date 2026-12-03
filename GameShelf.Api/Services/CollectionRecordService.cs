using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class CollectionRecordService : ICollectionRecordService
{
    private readonly IRepository<CollectionRecord> _collectionRecords;

    public CollectionRecordService(IRepository<CollectionRecord> collectionRecords)
    {
        _collectionRecords = collectionRecords;
    }

    public async Task<List<CollectionRecordDto>> GetAllAsync()
    {
        var collectionRecords = await _collectionRecords.GetAllAsync();
        return collectionRecords.Select(ToDto).ToList();
    }

    public async Task<CollectionRecordDto?> GetByIdAsync(int id)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        return collectionRecord is null ? null : ToDto(collectionRecord);
    }

    public async Task<CollectionRecordDto?> CreateAsync(CreateCollectionRecordDto dto)
    {
        var collectionRecord = new CollectionRecord
        {
            GameId = dto.GameId,
            ShelfId = dto.ShelfId,
            Condition = dto.Condition,
            Status = dto.Status,
            NumberOfPlays = dto.NumberOfPlays,
            Note = dto.Note
        };

        _collectionRecords.Add(collectionRecord);
        await _collectionRecords.SaveChangesAsync();
        return ToDto(collectionRecord);
    }

    public async Task<CollectionRecordDto?> UpdateAsync(int id, UpdateCollectionRecordDto dto)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        if (collectionRecord is null) return null;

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
        GameId = collectionRecord.GameId,
        Condition = collectionRecord.Condition,
        Status = collectionRecord.Status,
        NumberOfPlays = collectionRecord.NumberOfPlays,
        Note = collectionRecord.Note
    };
}