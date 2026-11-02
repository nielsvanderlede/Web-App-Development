using GameShelf.Api.Dtos;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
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
}
