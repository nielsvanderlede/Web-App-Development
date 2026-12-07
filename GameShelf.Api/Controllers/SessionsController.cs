using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class SessionsController : ControllerBase
{
    private readonly ISessionService _sessions;

    public SessionsController(ISessionService sessions)
    {
        _sessions = sessions;
    }

    [HttpGet]
    public async Task<ActionResult<List<SessionDto>>> GetAll()
        => Ok(await _sessions.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<SessionDto>> GetById(int id)
    {
        var session = await _sessions.GetByIdAsync(id);
        return session is null ? NotFound() : Ok(session);
    }

    [HttpPost]
    public async Task<ActionResult<SessionDto>> Create(CreateSessionDto dto)
    {
        // Zelfde "Naam (e-mail)"-label als de frontend gebruikt om te zien of je al ingeschreven bent.
        var organisator = $"{User.GetUserName()} ({User.GetUserEmail()})";
        var created = await _sessions.CreateAsync(organisator, dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<SessionDto>> Update(int id, UpdateSessionDto dto)
    {
        var updated = await _sessions.UpdateAsync(id, dto);
        return updated is null ? NotFound() : Ok(updated);
    }
}
