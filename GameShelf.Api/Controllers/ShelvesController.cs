using GameShelf.Api.Dtos;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using GameShelf.Api.Extensions; 

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class ShelvesController : ControllerBase
{
    private readonly IShelfService _shelves;

    public ShelvesController(IShelfService shelves)
    {
        _shelves = shelves;
    }

    [HttpGet]
    public async Task<ActionResult<List<ShelfDto>>> GetAll()
        => Ok(await _shelves.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ShelfDto>> GetById(int id)
    {
        var shelf = await _shelves.GetByIdAsync(id);
        return shelf is null ? NotFound() : Ok(shelf);
    }

    [HttpPost]
    public async Task<ActionResult<ShelfDto>> Create(CreateShelfDto dto)
    {
        var created = await _shelves.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ShelfDto>> Update(int id, UpdateShelfDto dto)
    {
        var updated = await _shelves.UpdateAsync(id, dto);
        return updated is null ? NotFound() : Ok(updated);
    }

    // De planken van de ingelogde gebruiker (id uit het token, niet uit de URL).
    [HttpGet("me")]
    public async Task<ActionResult<List<ShelfDto>>> GetMine()
        => Ok(await _shelves.GetShelvesByUserIdAsync(User.GetUserId()));

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _shelves.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }

    [HttpGet("{id:int}/collection_records")]
    public async Task<ActionResult<List<CollectionRecordListDto>>> GetCollectionRecords(int id)
    {
        var shelf = await _shelves.GetByIdAsync(id);
        return shelf is null ? NotFound() : Ok(shelf.CollectionRecords);
    }
}
