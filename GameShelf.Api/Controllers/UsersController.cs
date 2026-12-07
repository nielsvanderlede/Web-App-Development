using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// Alles hier vereist een geldig token, behalve registreren en inloggen ([AllowAnonymous]).
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IUserService _users;

    public UsersController(IUserService users)
    {
        _users = users;
    }

    [HttpGet]
    public async Task<ActionResult<List<UserDto>>> GetAll()
        => Ok(await _users.GetAllAsync());

    // De ingelogde gebruiker, bepaald door het token.
    [HttpGet("me")]
    public async Task<ActionResult<UserDto>> GetMe()
    {
        var user = await _users.GetByIdAsync(User.GetUserId());
        return user is null ? NotFound() : Ok(user);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<UserDto>> GetById(int id)
    {
        var user = await _users.GetByIdAsync(id);
        return user is null ? NotFound() : Ok(user);
    }

    // Registreren.
    [AllowAnonymous]
    [HttpPost]
    public async Task<ActionResult<UserDto>> Create(CreateUserDto createUserDto)
    {
        var user = await _users.CreateAsync(createUserDto);
        return CreatedAtAction(nameof(GetById), new { id = user.Id }, user);
    }

    // Je kunt alleen je eigen account wijzigen: het id komt uit het token, niet uit de URL.
    [HttpPut("me")]
    public async Task<IActionResult> UpdateMe(UpdateUserDto updateUserDto)
    {
        var updated = await _users.UpdateAsync(User.GetUserId(), updateUserDto);
        return updated ? NoContent() : NotFound();
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponseDto>> Login(LoginDto dto)
        => Ok(await _users.LoginAsync(dto.Email, dto.Password));
}
