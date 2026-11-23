using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Exceptions;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class UserService : IUserService
{
    private readonly IRepository<User> _users;
    private readonly IPasswordHasher<User> _hasher;

    public UserService(IRepository<User> users, IPasswordHasher<User> hasher)
    {
        _users = users;
        _hasher = hasher;
    }

    public async Task<List<UserDto>> GetAllAsync()
    {
        var users = await _users.GetAllAsync();
        return users.Select(ToDto).ToList();
    }

    public async Task<UserDto?> GetByIdAsync(int id)
    {
        var user = await _users.GetByIdAsync(id);
        return user is null ? null : ToDto(user);
    }

    private static UserDto ToDto(User user) => new()
    {
        Id = user.Id,
        Name = user.Name,
        Email = user.Email,
    };

    public async Task<UserDto> CreateAsync(CreateUserDto dto)
    {
        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email.Trim().ToLowerInvariant()
        };
        user.Password = _hasher.HashPassword(user, dto.Password);

        _users.Add(user);
        try
        {
            await _users.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (IsUniqueViolation(ex))
        {
            throw new ConflictException(nameof(User.Email), "Dit e-mailadres is al in gebruik.");
        }
        return ToDto(user);
    }

    public async Task<bool> UpdateAsync(int id, UpdateUserDto dto)
    {
        var user = await _users.GetByIdAsync(id);
        if (user is null) return false;

        user.Name = dto.Name;
        user.Email = dto.Email;
        user.Password = _hasher.HashPassword(user, dto.Password);

        _users.Update(user);
        await _users.SaveChangesAsync();
        return true;
    }

    private static bool IsUniqueViolation(DbUpdateException ex) =>
        ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 };
}