using GameShelf.Api.Dtos;

namespace GameShelf.Api.Services;

public interface ICollectionRecordService
{
    Task<List<CollectionRecordDto>> GetAllAsync();
    Task<CollectionRecordDto?> GetByIdAsync(int id);
    Task<List<CollectionRecordDto>> GetMine(int userId);
    Task<CollectionRecordDto> CreateAsync(CreateCollectionRecordDto dto);
    Task<CollectionRecordDto?> UpdateAsync(int id, UpdateCollectionRecordDto dto);
    Task<bool> DeleteAsync(int id);
    Task<List<LendingBoxDto>> GetLendingListAsync();
    Task<LendingBoxDto> CreateLendingBoxAsync(int ownerId, CreateLendingBoxDto dto);
}