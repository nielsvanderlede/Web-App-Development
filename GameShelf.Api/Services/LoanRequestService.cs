using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class LoanRequestService : ILoanRequestService
{
    private readonly IRepository<LoanRequest> _requests;
    private readonly IRepository<CollectionRecord> _collectionRecords;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;

    public LoanRequestService(IRepository<LoanRequest> requests, IRepository<CollectionRecord> collectionRecords,
        IRepository<Game> games, IRepository<User> users)
    {
        _requests = requests;
        _collectionRecords = collectionRecords;
        _games = games;
        _users = users;
    }

    // De aanvragen van één lid, nieuwste eerst. Alleen je eigen aanvragen (anders 403).
    public async Task<List<LoanRequestDto>> GetByUserIdAsync(int userId, int currentUserId)
    {
        if (userId != currentUserId)
            throw new ForbiddenException("Je kunt alleen je eigen aanvragen bekijken.");

        var requests = await _requests.GetAllAsync();
        var collectionRecords = (await _collectionRecords.GetAllAsync()).ToDictionary(collectionRecord => collectionRecord.Id);
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        return requests
            .Where(request => request.UserId == userId && collectionRecords.ContainsKey(request.CollectionRecordId))
            .OrderByDescending(request => request.CreatedAt)
            .Select(request =>
            {
                var collectionRecord = collectionRecords[request.CollectionRecordId];
                return ToDto(request, collectionRecord, games[collectionRecord.GameId], users[collectionRecord.UserId]);
            })
            .ToList();
    }

    // null = onbekende of gearchiveerde doos (404).
    public async Task<LoanRequestDto?> CreateAsync(int collectionRecordId, int userId)
    {
        // Het token kan nog geldig zijn terwijl het account inmiddels verwijderd is.
        if (await _users.GetByIdAsync(userId) is null)
            throw new UnauthorizedException("Je account bestaat niet meer. Log opnieuw in.");

        var collectionRecord = await _collectionRecords.GetByIdAsync(collectionRecordId);
        if (collectionRecord is null || collectionRecord.IsArchived) return null;

        if (collectionRecord.UserId == userId)
            throw new ValidationFailedException(nameof(LoanRequest.CollectionRecordId), "Je kunt je eigen doos niet aanvragen.");

        // Alleen een openstaande (Pending) aanvraag telt; na een afwijzing mag je opnieuw aanvragen.
        if ((await _requests.GetAllAsync()).Any(request =>
                request.CollectionRecordId == collectionRecordId && request.UserId == userId && request.Status == LoanRequestStatus.Pending))
            throw new ValidationFailedException(nameof(LoanRequest.CollectionRecordId), "Je hebt al een openstaande aanvraag voor deze doos.");

        var loanRequest = new LoanRequest
        {
            CollectionRecordId = collectionRecordId,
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
            throw new ValidationFailedException(nameof(LoanRequest.CollectionRecordId), "Je hebt al een openstaande aanvraag voor deze doos.");
        }

        var game = await _games.GetByIdAsync(collectionRecord.GameId);
        var owner = await _users.GetByIdAsync(collectionRecord.UserId);
        return ToDto(loanRequest, collectionRecord, game!, owner!);
    }

    // Binnenkomende aanvragen: alle aanvragen op dozen van de ingelogde gebruiker, nieuwste eerst.
    public async Task<List<IncomingLoanRequestDto>> GetIncomingAsync(int ownerId)
    {
        var collectionRecords = (await _collectionRecords.FindAsync(collectionRecord => collectionRecord.UserId == ownerId))
            .ToDictionary(collectionRecord => collectionRecord.Id);
        var collectionRecordIds = collectionRecords.Keys.ToList();
        var requests = await _requests.FindAsync(request => collectionRecordIds.Contains(request.CollectionRecordId));
        var games = (await _games.GetAllAsync()).ToDictionary(game => game.Id);
        var users = (await _users.GetAllAsync()).ToDictionary(user => user.Id);
        return requests
            // GameId is geen foreign key: sla een doos over waarvan het spel verwijderd is, in plaats van een 500.
            .Where(request => games.ContainsKey(collectionRecords[request.CollectionRecordId].GameId))
            .OrderByDescending(request => request.CreatedAt)
            .ThenByDescending(request => request.Id)
            .Select(request =>
            {
                var collectionRecord = collectionRecords[request.CollectionRecordId];
                return ToIncomingDto(request, collectionRecord, games[collectionRecord.GameId], users[request.UserId]);
            })
            .ToList();
    }

    // Goedkeuren wijst alle andere openstaande aanvragen op dezelfde doos af.
    // Goedkeuren maakt nog geen lening aan; dat doet LoanService als de doos van hand wisselt (#116).
    // null = onbekende aanvraag (404).
    public async Task<IncomingLoanRequestDto?> ApproveAsync(int requestId, int currentUserId)
    {
        var found = await FindRequestToDecideAsync(requestId, currentUserId);
        if (found is null) return null;
        var (request, collectionRecord, game) = found.Value;

        request.Status = LoanRequestStatus.Approved;
        var otherPendingRequests = await _requests.FindAsync(other =>
            other.CollectionRecordId == request.CollectionRecordId && other.Id != request.Id && other.Status == LoanRequestStatus.Pending);
        foreach (var other in otherPendingRequests)
            other.Status = LoanRequestStatus.Rejected;

        // Eén SaveChangesAsync: EF Core voert alle wijzigingen uit in één transactie,
        // dus goedkeuren en de andere aanvragen afwijzen gebeurt samen of helemaal niet.
        await _requests.SaveChangesAsync();
        return await ToIncomingDtoAsync(request, collectionRecord, game);
    }

    // Afwijzen raakt alleen deze ene aanvraag. null = onbekende aanvraag (404).
    public async Task<IncomingLoanRequestDto?> RejectAsync(int requestId, int currentUserId)
    {
        var found = await FindRequestToDecideAsync(requestId, currentUserId);
        if (found is null) return null;
        var (request, collectionRecord, game) = found.Value;

        request.Status = LoanRequestStatus.Rejected;
        await _requests.SaveChangesAsync();
        return await ToIncomingDtoAsync(request, collectionRecord, game);
    }

    // null = onbekende aanvraag, of het spel van de doos is verwijderd (staat dan ook niet in incoming).
    // Alleen de eigenaar van de doos beslist (anders 403), en alleen over een openstaande aanvraag (anders 400).
    // Eerst de eigenaar controleren, zodat een ander niets te weten komt over de status van de aanvraag.
    // Alles wordt gecontroleerd vóór het opslaan, zodat er niets half wordt gewijzigd.
    private async Task<(LoanRequest Request, CollectionRecord CollectionRecord, Game Game)?> FindRequestToDecideAsync(int requestId, int currentUserId)
    {
        var request = await _requests.GetByIdAsync(requestId);
        if (request is null) return null;

        // Bestaat altijd: CollectionRecordId is een verplichte foreign key (cascade delete).
        var collectionRecord = (await _collectionRecords.GetByIdAsync(request.CollectionRecordId))!;
        // GameId is geen foreign key: het spel kan verwijderd zijn.
        var game = await _games.GetByIdAsync(collectionRecord.GameId);
        if (game is null) return null;

        if (collectionRecord.UserId != currentUserId)
            throw new ForbiddenException("Alleen de eigenaar van de doos kan een aanvraag goedkeuren of afwijzen.");

        if (request.Status != LoanRequestStatus.Pending)
            throw new ValidationFailedException(nameof(LoanRequest.Status), "Alleen een openstaande aanvraag kan worden goedgekeurd of afgewezen.");

        return (request, collectionRecord, game);
    }

    private async Task<IncomingLoanRequestDto> ToIncomingDtoAsync(LoanRequest request, CollectionRecord collectionRecord, Game game)
    {
        // Bestaat altijd: UserId is een verplichte foreign key (cascade delete).
        var requester = await _users.GetByIdAsync(request.UserId);
        return ToIncomingDto(request, collectionRecord, game, requester!);
    }

    // Van de aanvrager alleen id en naam (geen e-mail).
    private static IncomingLoanRequestDto ToIncomingDto(LoanRequest request, CollectionRecord collectionRecord, Game game, User requester) => new()
    {
        Id = request.Id,
        CollectionRecord = new CollectionRecordDto { Id = collectionRecord.Id, Condition = collectionRecord.Condition, IsArchived = collectionRecord.IsArchived },
        Game = new GameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Requester = new LoanRequesterDto { Id = requester.Id, Name = requester.Name },
        Status = request.Status,
        CreatedAt = DateTime.SpecifyKind(request.CreatedAt, DateTimeKind.Utc)
    };

    // Van de eigenaar alleen id en naam (geen e-mail).
    private static LoanRequestDto ToDto(LoanRequest request, CollectionRecord collectionRecord, Game game, User owner) => new()
    {
        Id = request.Id,
        CollectionRecord = new CollectionRecordDto { Id = collectionRecord.Id, Condition = collectionRecord.Condition, IsArchived = collectionRecord.IsArchived },
        Game = new GameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = owner.Id, Name = owner.Name },
        Status = request.Status,
        // SQLite bewaart geen tijdzone; we slaan altijd UTC op, dus markeer het ook zo (JSON krijgt dan een "Z").
        CreatedAt = DateTime.SpecifyKind(request.CreatedAt, DateTimeKind.Utc)
    };
}
