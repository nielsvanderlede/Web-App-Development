using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// De uitleenlijst. Elk ingelogd lid mag alle dozen zien;
// wijzigen en verwijderen mag alleen de eigenaar (anders 403).
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class BoxesController : ControllerBase
{
    private readonly IBoxService _boxes;

    public BoxesController(IBoxService boxes) => _boxes = boxes;

    [HttpGet]
    public async Task<ActionResult<List<BoxDto>>> GetAll()
        => Ok(await _boxes.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<BoxDto>> GetById(int id)
    {
        var box = await _boxes.GetByIdAsync(id);
        return box is null ? NotFound() : Ok(box);
    }

    // De eigenaar is de ingelogde gebruiker (uit het token, niet uit de body).
    [HttpPost]
    public async Task<ActionResult<BoxDto>> Create(CreateBoxDto dto)
    {
        var box = await _boxes.CreateAsync(User.GetUserId(), dto);
        return CreatedAtAction(nameof(GetById), new { id = box.Id }, box);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<BoxDto>> Update(int id, UpdateBoxDto dto)
    {
        var updated = await _boxes.UpdateAsync(id, User.GetUserId(), dto);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _boxes.DeleteAsync(id, User.GetUserId());
        return deleted ? NoContent() : NotFound();
    }
}
