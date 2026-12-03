using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class GamesController : ControllerBase
{
    private readonly IGameService _games;

    public GamesController(IGameService games)
    {
        _games = games;
    }

    [HttpGet]
    public async Task<ActionResult<List<GameDto>>> GetAll()
        => Ok(await _games.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<GameDto>> GetById(int id)
    {
        var game = await _games.GetByIdAsync(id);
        return game is null ? NotFound() : Ok(game);
    }

    // De catalogus beheren mag alleen een manager. Een lid krijgt 403 Forbidden.
    [Authorize(Roles = Roles.Manager)]
    [HttpPost]
    public async Task<ActionResult<GameDto>> Create(CreateGameDto createGameDto)
    {
        var game = await _games.CreateAsync(createGameDto);
        return CreatedAtAction(nameof(GetById), new { id = game.Id }, game);
    }

    [Authorize(Roles = Roles.Manager)]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _games.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }

    [Authorize(Roles = Roles.Manager)]
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateGameDto updateGameDto)
    {
        var updated = await _games.UpdateAsync(id, updateGameDto);
        return updated ? NoContent() : NotFound();
    }
}
