using GameShelf.Api.Dtos;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Route("api/wishes")]
[Route("api/wishlist")]
public class WishesController : ControllerBase
{
    private readonly IWishService _wishes;

    public WishesController(IWishService wishes) => _wishes = wishes;

    [HttpGet]
    public async Task<ActionResult<List<WishDto>>> GetAll()
        => Ok(await _wishes.GetAllAsync());

    [HttpGet("user/{userId:int}")]
    public async Task<ActionResult<List<WishDto>>> GetWishesByUserId(int userId)
        => Ok(await _wishes.GetWishesByUserIdAsync(userId));

    [HttpGet("{id:int}")]
    public async Task<ActionResult<WishDto>> GetById(int id)
    {
        var wish = await _wishes.GetByIdAsync(id);
        return wish is null ? NotFound() : Ok(wish);
    }

    [HttpPost]
    public async Task<ActionResult<WishDto>> Create(CreateWishDto dto)
    {
        var wish = await _wishes.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = wish.Id }, wish);
    }
}
