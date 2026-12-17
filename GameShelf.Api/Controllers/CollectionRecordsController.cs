using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CollectionRecordsController : ControllerBase
{
    private readonly ICollectionRecordService _collectionRecords;

    public CollectionRecordsController(ICollectionRecordService collectionRecords)
    {
        _collectionRecords = collectionRecords;
    }

    [HttpGet]
    public async Task<ActionResult<List<CollectionRecordDto>>> GetAll()
        => Ok(await _collectionRecords.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CollectionRecordDto>> GetById(int id)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        return collectionRecord is null ? NotFound() : Ok(collectionRecord);
    }

    [HttpGet("me")]
    public async Task<ActionResult<List<CollectionRecordDto>>> GetMine()
        => Ok(await _collectionRecords.GetMine(User.GetUserId()));

    [HttpPost]
    public async Task<ActionResult<CollectionRecordDto>> Create(CreateCollectionRecordDto dto)
    {
        var created = await _collectionRecords.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<CollectionRecordDto>> Update(int id, UpdateCollectionRecordDto dto)
    {
        var updated = await _collectionRecords.UpdateAsync(id, dto);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _collectionRecords.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
