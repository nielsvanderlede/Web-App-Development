using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class ShelfService : IShelfService
{
    private readonly IRepository<Shelf> _shelves;

    public ShelfService(IRepository<Shelf> shelves)
    {
        _shelves = shelves;
    }

    public async Task<List<ShelfDto>> GetAllAsync()
    {
        var shelves = await _shelves.GetAllAsync(shelf => shelf.CollectionRecords);
        return shelves.Select(ToDto).ToList();
    }

    public async Task<ShelfDto?> GetByIdAsync(int id)
    {
        var shelf = await _shelves.GetByIdAsync(id, shelf => shelf.CollectionRecords);
        return shelf is null ? null : ToDto(shelf);
    }

    public async Task<ShelfDto> CreateAsync(CreateShelfDto dto)
    {
        Shelf shelf = new Shelf
        {
            Title = dto.Title,
            ImageUrl = dto.ImageUrl
        };

        _shelves.Add(shelf);
        await _shelves.SaveChangesAsync();

        return ToDto(shelf);
    }

    public async Task<ShelfDto?> UpdateAsync(int id, UpdateShelfDto dto)
    {
        var shelf = await _shelves.GetByIdAsync(id);
        if (shelf is null) return null;

        shelf.Title = dto.Title;
        shelf.ImageUrl = dto.ImageUrl;
        await _shelves.SaveChangesAsync();
        return ToDto(shelf);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var shelf = await _shelves.GetByIdAsync(id);
        if (shelf is null) return false;

        _shelves.Delete(shelf);
        await _shelves.SaveChangesAsync();

        return true;
    }

    public static ShelfDto ToDto(Shelf shelf) => new()
    {
        Id = shelf.Id,
        Title = shelf.Title,
        ImageUrl = shelf.ImageUrl,
        CollectionRecords = shelf.CollectionRecords.Select(CollectionRecordService.ToCollectionRecordListDto).ToList()
    };

    public static CollectionRecordShelfDto ToCollectionRecordShelfDto(Shelf shelf) => new()
    {
        Id = shelf.Id,
        Title = shelf.Title,
        ImageUrl = shelf.ImageUrl
    };
}
