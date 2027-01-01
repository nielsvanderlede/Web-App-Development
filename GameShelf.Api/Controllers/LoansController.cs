using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class LoansController : ControllerBase
{
    private readonly ILoanService _loans;

    public LoansController(ILoanService loans) => _loans = loans;

    // De doos wisselt van hand: een goedgekeurde aanvraag wordt een lening (#116).
    // Alleen de eigenaar van de doos (anders 403).
    // Geen CreatedAtAction: er is (nog) geen endpoint voor één lening.
    [HttpPost("/api/loanrequests/{requestId:int}/loan")]
    public async Task<ActionResult<LoanDto>> Start(int requestId, StartLoanDto dto)
    {
        var loan = await _loans.StartAsync(requestId, User.GetUserId(), dto.DueDate!.Value);
        return loan is null ? NotFound() : StatusCode(StatusCodes.Status201Created, loan);
    }
}
