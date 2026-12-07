using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class LoanRequestService : ILoanRequestService
{
    private readonly IRepository<LoanRequest> _requests;
    private readonly IRepository<Box> _boxes;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;

    public LoanRequestService(IRepository<LoanRequest> requests, IRepository<Box> boxes,
        IRepository<Game> games, IRepository<User> users)
    {
        _requests = requests;
        _boxes = boxes;
        _games = games;
        _users = users;
    }

    // De aanvragen van één lid, nieuwste eerst. Alleen je eigen aanvragen (anders 403).
    public async Task<List<LoanRequestDto>> GetByUserIdAsync(int userId, int currentUserId)
    {
        if (userId != currentUserId)
            throw new ForbiddenException("Je kunt alleen je eigen aanvragen bekijken.");

        var requests = await _requests.GetAllAsync();
        var boxes = (await _boxes.GetAllAsync()).ToDictionary(box => box.Id);
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        return requests
            .Where(request => request.UserId == userId && boxes.ContainsKey(request.BoxId))
            .OrderByDescending(request => request.CreatedAt)
            .Select(request =>
            {
                var box = boxes[request.BoxId];
                return ToDto(request, box, games[box.GameId], users[box.UserId]);
            })
            .ToList();
    }

    // null = onbekende of gearchiveerde doos (404).
    public async Task<LoanRequestDto?> CreateAsync(int boxId, int userId)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        if (await _users.GetByIdAsync(userId) is null)
            throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        var box = await _boxes.GetByIdAsync(boxId);
        if (box is null || box.IsArchived) return null;

        if (box.UserId == userId)
            throw new ValidationFailedException(nameof(LoanRequest.BoxId), "Je kunt je eigen doos niet aanvragen.");

        // Alleen een openstaande (Pending) aanvraag telt; na een afwijzing mag je opnieuw aanvragen.
        if ((await _requests.GetAllAsync()).Any(request =>
                request.BoxId == boxId && request.UserId == userId && request.Status == LoanRequestStatus.Pending))
            throw new ValidationFailedException(nameof(LoanRequest.BoxId), "Je hebt al een openstaande aanvraag voor deze doos.");

        var loanRequest = new LoanRequest
        {
            BoxId = boxId,
            UserId = userId,
            Status = LoanRequestStatus.Pending,
            CreatedAt = DateTime.UtcNow
        };
        _requests.Add(loanRequest);
        try
        {
            await _requests.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 })
        {
            // Twee gelijktijdige aanvragen: de unieke index (alleen voor Pending) houdt de tweede tegen.
            throw new ValidationFailedException(nameof(LoanRequest.BoxId), "Je hebt al een openstaande aanvraag voor deze doos.");
        }

        var game = await _games.GetByIdAsync(box.GameId);
        var owner = await _users.GetByIdAsync(box.UserId);
        return ToDto(loanRequest, box, game!, owner!);
    }

    // Van de eigenaar alleen id en naam (geen e-mail).
    private static LoanRequestDto ToDto(LoanRequest request, Box box, Game game, User owner) => new()
    {
        Id = request.Id,
        Box = new LoanRequestBoxDto { Id = box.Id, Condition = box.Condition, IsArchived = box.IsArchived },
        Game = new BoxGameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = owner.Id, Name = owner.Name },
        Status = request.Status,
        // SQLite bewaart geen tijdzone; we slaan altijd UTC op, dus markeer het ook zo (JSON krijgt dan een "Z").
        CreatedAt = DateTime.SpecifyKind(request.CreatedAt, DateTimeKind.Utc)
    };
}
