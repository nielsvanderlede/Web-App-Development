using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;

namespace GameShelf.Api.Services;

public class BoxService : IBoxService
{
    private readonly IRepository<Box> _boxes;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;
    private readonly IRepository<LoanRequest> _requests;

    public BoxService(IRepository<Box> boxes, IRepository<Game> games, IRepository<User> users,
        IRepository<LoanRequest> requests)
    {
        _boxes = boxes;
        _games = games;
        _users = users;
        _requests = requests;
    }

    // De uitleenlijst: alle (niet-gearchiveerde) dozen van alle leden.
    public async Task<List<BoxDto>> GetAllAsync()
    {
        var boxes = (await _boxes.GetAllAsync()).Where(box => !box.IsArchived);
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        return boxes
            .Where(box => games.ContainsKey(box.GameId) && users.ContainsKey(box.UserId))
            .Select(box => ToDto(box, games[box.GameId], users[box.UserId]))
            .ToList();
    }

    public async Task<BoxDto?> GetByIdAsync(int id)
    {
        var box = await GetActiveAsync(id);
        return box is null ? null : await ToDtoAsync(box);
    }

    public async Task<BoxDto> CreateAsync(int userId, CreateBoxDto dto)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        var user = await _users.GetByIdAsync(userId);
        if (user is null)
            throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        // Alleen een spel uit de catalogus; bewust geen controle op de collectie van de eigenaar.
        var game = await _games.GetByIdAsync(dto.GameId);
        if (game is null)
            throw new ValidationFailedException(nameof(dto.GameId), "Spel bestaat niet.");

        var box = new Box
        {
            UserId = userId,
            GameId = game.Id,
            Condition = dto.Condition.Trim()
        };
        _boxes.Add(box);
        await _boxes.SaveChangesAsync();
        return ToDto(box, game, user);
    }

    // null = onbekende of gearchiveerde doos (404); een ander dan de eigenaar krijgt een ForbiddenException (403).
    public async Task<BoxDto?> UpdateAsync(int id, int userId, UpdateBoxDto dto)
    {
        var box = await GetActiveAsync(id);
        if (box is null) return null;
        EnsureOwner(box, userId);

        box.Condition = dto.Condition.Trim();
        await _boxes.SaveChangesAsync();
        return await ToDtoAsync(box);
    }

    // Van de lijst halen = archiveren (soft delete). Openstaande aanvragen vervallen;
    // afgeronde aanvragen (Approved/Rejected) blijven bestaan, met de doos erbij.
    public async Task<bool> DeleteAsync(int id, int userId)
    {
        var box = await GetActiveAsync(id);
        if (box is null) return false;
        EnsureOwner(box, userId);

        box.IsArchived = true;
        var pending = (await _requests.GetAllAsync())
            .Where(request => request.BoxId == box.Id && request.Status == LoanRequestStatus.Pending);
        foreach (var request in pending)
            _requests.Delete(request);

        // Eén DbContext voor alle repositories: dit slaat het archiveren en verwijderen in één keer op.
        await _boxes.SaveChangesAsync();
        return true;
    }

    // Een gearchiveerde doos bestaat voor de uitleenlijst niet meer (404).
    private async Task<Box?> GetActiveAsync(int id)
    {
        var box = await _boxes.GetByIdAsync(id);
        return box is null || box.IsArchived ? null : box;
    }

    private static void EnsureOwner(Box box, int userId)
    {
        if (box.UserId != userId)
            throw new ForbiddenException("Alleen de eigenaar mag deze doos wijzigen of verwijderen.");
    }

    private async Task<BoxDto> ToDtoAsync(Box box)
    {
        var game = await _games.GetByIdAsync(box.GameId);
        var user = await _users.GetByIdAsync(box.UserId);
        return ToDto(box, game!, user!);
    }

    // Spel en eigenaar erbij voor de frontend; van de eigenaar alleen id en naam (geen e-mail).
    private static BoxDto ToDto(Box box, Game game, User user) => new()
    {
        Id = box.Id,
        Game = new BoxGameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = user.Id, Name = user.Name },
        Condition = box.Condition
    };
}
