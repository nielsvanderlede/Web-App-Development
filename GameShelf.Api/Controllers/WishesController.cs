using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class WishesController : ControllerBase
{
    private readonly IWishService _wishes;

    public WishesController(IWishService wishes) => _wishes = wishes;

    [HttpGet("/api/wishlist")]
    public async Task<ActionResult<List<WishDto>>> GetMyWishlist()
        => Ok(await _wishes.GetMyWishlistAsync(User.GetUserId()));

    [HttpGet("/api/users/{userId:int}/wishlist")]
    public async Task<ActionResult<List<WishDto>>> GetByUserId(int userId)
        => Ok(await _wishes.GetWishesByUserIdAsync(userId));

    [HttpGet]
    public async Task<ActionResult<List<WishDto>>> GetAll()
        => Ok(await _wishes.GetAllAsync());

    // De wensen van de ingelogde gebruiker (id uit het token, niet uit de URL).
    [HttpGet("me")]
    public async Task<ActionResult<List<WishDto>>> GetMine()
        => Ok(await _wishes.GetWishesByUserIdAsync(User.GetUserId()));

    [HttpGet("{id:int}")]
    public async Task<ActionResult<WishDto>> GetById(int id)
    {
        var wish = await _wishes.GetByIdAsync(id);
        return wish is null ? NotFound() : Ok(wish);
    }

    [HttpPost]
    public async Task<ActionResult<WishDto>> Create(CreateWishDto dto)
    {
        var wish = await _wishes.CreateAsync(User.GetUserId(), dto);
        return CreatedAtAction(nameof(GetById), new { id = wish.Id }, wish);
    }

    [HttpDelete("/api/wishlist/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _wishes.DeleteAsync(id, User.GetUserId());
        return deleted ? NoContent() : NotFound();
    }
}
