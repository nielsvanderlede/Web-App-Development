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
        var organizerId = User.GetUserId();
        var created = await _sessions.CreateAsync(dto, organizerId);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<SessionDto>> Update(int id, UpdateSessionDto dto)
    {
        var updated = await _sessions.UpdateAsync(id, dto, User.GetUserId());
        return updated is null ? NotFound() : Ok(updated);
    }

    // Alleen de host of een commissielid (anders 403).
    [HttpPost("{id:int}/cancel")]
    public async Task<ActionResult<SessionDto>> Cancel(int id)
    {
        var cancelled = await _sessions.CancelAsync(id, User.GetUserId(), User.IsCommittee());
        return cancelled is null ? NotFound() : Ok(cancelled);
    }
}
