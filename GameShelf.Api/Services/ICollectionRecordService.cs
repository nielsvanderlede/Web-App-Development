using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ICollectionRecordService
{
    Task<CollectionRecordDto?> GetByIdAsync(int id);
    Task<List<CollectionRecordDto>> GetMine(int userId);
    Task<CollectionRecordDto> CreateAsync(int userId, CreateCollectionRecordDto dto);
    Task<CollectionRecordDto?> UpdateAsync(int id, int userId, UpdateCollectionRecordDto dto);
    Task<bool> DeleteAsync(int id, int userId);
    Task<List<LendingBoxDto>> GetLendingListAsync();
    Task<LendingBoxDto> CreateLendingBoxAsync(int ownerId, CreateLendingBoxDto dto);
}