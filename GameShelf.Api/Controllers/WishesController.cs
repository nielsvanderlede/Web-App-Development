using GameShelf.Api.Dtos;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WishesController : ControllerBase
{
    private readonly IWishService _wishes;

    public WishesController(IWishService wishes) => _wishes = wishes;

    [HttpGet]
    public async Task<ActionResult<List<WishDto>>> GetAll([FromQuery] int userId)
        => Ok(await _wishes.GetAllAsync(userId));

    [HttpGet("{id:int}")]
    public async Task<ActionResult<WishDto>> GetById(int id, [FromQuery] int userId)
    {
        var wish = await _wishes.GetByIdAsync(id, userId);
        return wish is null ? NotFound() : Ok(wish);
    }

    [HttpPost]
    public async Task<ActionResult<WishDto>> Create(CreateWishDto dto)
    {
        var wish = await _wishes.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = wish.Id, userId = dto.UserId }, wish);
    }
}
