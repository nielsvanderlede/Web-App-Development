using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// Leenaanvragen doen (#113) en goedkeuren/afwijzen (#115). Lening starten (#116) staat in LoansController.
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

    // Binnenkomende aanvragen: alle aanvragen op dozen van de ingelogde gebruiker, nieuwste eerst.
    [HttpGet("incoming")]
    public async Task<ActionResult<List<IncomingLoanRequestDto>>> GetIncoming()
        => Ok(await _requests.GetIncomingAsync(User.GetUserId()));

    // Alleen de eigenaar van de doos (anders 403) en alleen een Pending aanvraag (anders 400).
    // Goedkeuren wijst de andere openstaande aanvragen op dezelfde doos af.
    [HttpPost("{id:int}/approve")]
    public async Task<ActionResult<IncomingLoanRequestDto>> Approve(int id)
    {
        var request = await _requests.ApproveAsync(id, User.GetUserId());
        return request is null ? NotFound() : Ok(request);
    }

    [HttpPost("{id:int}/reject")]
    public async Task<ActionResult<IncomingLoanRequestDto>> Reject(int id)
    {
        var request = await _requests.RejectAsync(id, User.GetUserId());
        return request is null ? NotFound() : Ok(request);
    }

    // Een doos aanvragen. De aanvrager is de ingelogde gebruiker (uit het token, niet uit de body).
    // Geen CreatedAtAction: er is (nog) geen endpoint voor één aanvraag.
    [HttpPost("/api/boxes/{boxId:int}/requests")]
    public async Task<ActionResult<LoanRequestDto>> Create(int boxId)
    {
        var request = await _requests.CreateAsync(boxId, User.GetUserId());
        return request is null ? NotFound() : StatusCode(StatusCodes.Status201Created, request);
    }
}
