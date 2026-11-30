using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Exceptions;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class UserService : IUserService
{
    private const string EmailInUseMessage = "Dit e-mailadres is al in gebruik.";

    private readonly IUserRepository _users;
    private readonly IPasswordHasher<User> _hasher;

    public UserService(IUserRepository users, IPasswordHasher<User> hasher)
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

    public async Task<UserDto> CreateAsync(CreateUserDto dto)
    {
        var email = NormalizeEmail(dto.Email);

        if (await _users.GetByEmailAsync(email) is not null)
            throw new ConflictException(nameof(User.Email), EmailInUseMessage);

        var user = new User
        {
            Name = dto.Name,
            Email = email
        };
        user.Password = _hasher.HashPassword(user, dto.Password);

        _users.Add(user);
        try
        {
            await _users.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (IsUniqueViolation(ex))
        {
            throw new ConflictException(nameof(User.Email), EmailInUseMessage);
        }
        return ToDto(user);
    }

    public async Task<bool> UpdateAsync(int id, UpdateUserDto dto)
    {
        var user = await _users.GetByIdAsync(id);
        if (user is null) return false;

        var email = NormalizeEmail(dto.Email);

        var existing = await _users.GetByEmailAsync(email);
        if (existing is not null && existing.Id != id)
            throw new ConflictException(nameof(User.Email), EmailInUseMessage);

        user.Name = dto.Name;
        user.Email = email;

        // Alleen het wachtwoord wijzigen als er een nieuw is meegegeven
        if (!string.IsNullOrEmpty(dto.Password))
            user.Password = _hasher.HashPassword(user, dto.Password);

        _users.Update(user);
        try
        {
            await _users.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (IsUniqueViolation(ex))
        {
            throw new ConflictException(nameof(User.Email), EmailInUseMessage);
        }
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var user = await _users.GetByIdAsync(id);
        if (user is null) return false;

        _users.Delete(user);
        await _users.SaveChangesAsync();
        return true;
    }

    public async Task<UserDto?> LoginAsync(string email, string password)
    {
        var user = await _users.GetByEmailAsync(NormalizeEmail(email));
        if (user is null) return null;

        var result = _hasher.VerifyHashedPassword(user, user.Password, password);
        if (result == PasswordVerificationResult.Failed) return null;
        return ToDto(user);
    }

    private static string NormalizeEmail(string email) => email.Trim().ToLowerInvariant();

    private static UserDto ToDto(User user) => new()
    {
        Id = user.Id,
        Name = user.Name,
        Email = user.Email
    };
    private static bool IsUniqueViolation(DbUpdateException ex) =>
        ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 };
}