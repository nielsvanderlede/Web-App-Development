using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Models;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/sessions/{sessionId:int}/signups")]
public class SignUpsController : ControllerBase
{
    private readonly ISignUpService _signUps;

    public SignUpsController(ISignUpService signUps)
    {
        _signUps = signUps;
    }

    // GET /api/sessions/1/signups
    [HttpGet]
    public async Task<ActionResult<List<SignUpDto>>> GetBySession(int sessionId)
    {
        var signUps = await _signUps.GetBySessionIdAsync(sessionId);
        return signUps is null ? NotFound() : Ok(signUps);
    }

    // GET /api/sessions/1/signups/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<SignUpDto>> GetById(int sessionId, int id)
    {
        var signUp = await _signUps.GetByIdAsync(id);
        return signUp is null || signUp.SessionId != sessionId ? NotFound() : Ok(signUp);
    }

    // POST /api/sessions/1/signups
    [HttpPost]
    public async Task<ActionResult<SignUpDto>> Create(int sessionId, CreateSignUpDto dto)
    {
        var memberId = User.GetUserId();
        var created = await _signUps.CreateAsync(sessionId, memberId, dto.GameId);

        if (created is null)
            return NotFound();

        return CreatedAtAction(nameof(GetById), new { sessionId, id = created.Id }, created);
    }

    // PUT /api/sessions/1/signups/5
    [HttpPut("{id:int}")]
    public async Task<ActionResult<SignUpDto>> Update(int sessionId, int id, UpdateSignUpDto dto)
    {

        var updated = await _signUps.UpdateAsync(id, User.GetUserId(), dto);
        return updated is null || updated.SessionId != sessionId ? NotFound() : Ok(updated);
    }

    // DELETE /api/sessions/1/signups/5
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int sessionId, int id)
    {
        var signUp = await _signUps.GetByIdAsync(id);
        if (signUp is null || signUp.SessionId != sessionId)
            return NotFound();

        // Alleen eigen inschrijving (of organisator/admin) mag verwijderd worden
        if (signUp.MemberId != User.GetUserId())
            return Forbid();

        await _signUps.DeleteAsync(id);
        return NoContent();
    }
}