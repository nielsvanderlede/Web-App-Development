using GameShelf.Api.Dtos;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Exceptions;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class UserService : IUserService
{
    private const string EmailInUseMessage = "Dit e-mailadres is al in gebruik.";

    private readonly IUserRepository _users;
    private readonly ITokenService _tokens;

    public UserService(IUserRepository users, ITokenService tokens)
    {
        _users = users;
        _tokens = tokens;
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
            Email = email,
            // BCrypt: elke hash krijgt een eigen salt en een kostfactor (11 = 2^11 rondes).
            // De salt zit in de hash-string zelf ("$2a$11$..."), dus geen aparte kolom nodig.
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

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
            user.Password = BCrypt.Net.BCrypt.HashPassword(dto.Password);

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

    public async Task<LoginResponseDto> LoginAsync(string email, string password)
    {
        var user = await _users.GetByEmailAsync(NormalizeEmail(email));

        // Onbekend e-mailadres en fout wachtwoord krijgen bewust dezelfde melding.
        if (user is null || !VerifyPassword(password, user.Password))
        {
            throw new UnauthorizedException("Ongeldig e-mailadres of wachtwoord.");
        }

        return new LoginResponseDto
        {
            Token = _tokens.CreateToken(user),
            User = ToDto(user)
        };
    }

    // BCrypt.Verify gooit een SaltParseException als de opgeslagen hash geen BCrypt-hash is
    // (bijv. een account van vóór de overstap op BCrypt). Dat telt als "wachtwoord klopt niet".
    private static bool VerifyPassword(string password, string hash)
    {
        try
        {
            return BCrypt.Net.BCrypt.Verify(password, hash);
        }
        catch (BCrypt.Net.SaltParseException)
        {
            return false;
        }
    }

    private static string NormalizeEmail(string email) => email.Trim().ToLowerInvariant();

    private static UserDto ToDto(User user) => new()
    {
        Id = user.Id,
        Name = user.Name,
        Email = user.Email,
        Role = user.Role,
        IsCommittee = user.IsCommittee
    };
    private static bool IsUniqueViolation(DbUpdateException ex) =>
        ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 };
}