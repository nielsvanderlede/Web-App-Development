using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// Leenaanvragen. Goedkeuren/afwijzen (#115) en lening starten (#116) komen later.
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class LoanRequestsController : ControllerBase
{
    private readonly ILoanRequestService _requests;

    public LoanRequestsController(ILoanRequestService requests) => _requests = requests;

    // De aanvragen van een lid; alleen je eigen id mag (anders 403).
    [HttpGet("user/{userId:int}")]
    public async Task<ActionResult<List<LoanRequestDto>>> GetByUser(int userId)
        => Ok(await _requests.GetByUserIdAsync(userId, User.GetUserId()));

    // Een doos aanvragen. De aanvrager is de ingelogde gebruiker (uit het token, niet uit de body).
    // Geen CreatedAtAction: er is (nog) geen endpoint voor één aanvraag.
    [HttpPost("/api/boxes/{boxId:int}/requests")]
    public async Task<ActionResult<LoanRequestDto>> Create(int boxId)
    {
        var request = await _requests.CreateAsync(boxId, User.GetUserId());
        return request is null ? NotFound() : StatusCode(StatusCodes.Status201Created, request);
    }
}
