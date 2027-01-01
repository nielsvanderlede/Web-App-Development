using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// De collectie van de ingelogde gebruiker (#106). De eigenaar komt altijd uit het token.
[ApiController]
[Authorize]
[Route("api/collection")]
public class CollectionController : ControllerBase
{
    private readonly ICollectionRecordService _collectionRecords;

    public CollectionController(ICollectionRecordService collectionRecords)
    {
        _collectionRecords = collectionRecords;
    }

    [HttpGet]
    public async Task<ActionResult<List<CollectionRecordDto>>> GetMine()
        => Ok(await _collectionRecords.GetMine(User.GetUserId()));

    [HttpPost]
    public async Task<ActionResult<CollectionRecordDto>> Create(CreateCollectionRecordDto dto)
    {
        var created = await _collectionRecords.CreateAsync(User.GetUserId(), dto);
        return CreatedAtAction(nameof(CollectionRecordsController.GetById), "CollectionRecords", new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<CollectionRecordDto>> Update(int id, UpdateCollectionRecordDto dto)
    {
        var updated = await _collectionRecords.UpdateAsync(id, User.GetUserId(), dto);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _collectionRecords.DeleteAsync(id, User.GetUserId());
        return deleted ? NoContent() : NotFound();
    }
}
