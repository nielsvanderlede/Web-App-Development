using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Route("api/wishlist/{id:int}/offers")]
public class OffersController : ControllerBase
{
    private readonly IOfferService _offers;

    public OffersController(IOfferService offers) => _offers = offers;

    [Authorize]
    [HttpGet("/api/offers/incoming")]
    public async Task<ActionResult<List<OfferListDto>>> GetIncoming()
        => Ok(await _offers.GetIncomingAsync(User.GetUserId()));

    [Authorize]
    [HttpGet("/api/offers/outgoing")]
    public async Task<ActionResult<List<OfferListDto>>> GetOutgoing()
        => Ok(await _offers.GetOutgoingAsync(User.GetUserId()));

    [HttpPost]
    public async Task<ActionResult<OfferDto>> Create(int id, CreateOfferDto dto)
        => StatusCode(StatusCodes.Status201Created, await _offers.CreateAsync(id, dto));

    [Authorize]
    [HttpPost("{offerId:int}/accept")]
    public async Task<ActionResult<OfferDto>> Accept(int id, int offerId)
    {
        var offer = await _offers.AcceptAsync(id, offerId, User.GetUserId());
        return offer is null ? NotFound() : Ok(offer);
    }
}
