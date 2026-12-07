using GameShelf.Api.Dtos;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Route("api/wishlist/{id:int}/offers")]
public class OffersController : ControllerBase
{
    private readonly IOfferService _offers;

    public OffersController(IOfferService offers) => _offers = offers;

    [HttpPost]
    public async Task<ActionResult<OfferDto>> Create(int id, CreateOfferDto dto)
        => StatusCode(StatusCodes.Status201Created, await _offers.CreateAsync(id, dto));
}
