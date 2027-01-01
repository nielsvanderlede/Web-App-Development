using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Services;

public class LoanService : ILoanService
{
    private const string BoxIsLentMessage = "Deze doos is al uitgeleend.";
    private const int SqliteUniqueConstraintError = 2067;

    private readonly IRepository<Loan> _loans;
    private readonly IRepository<LoanRequest> _requests;
    private readonly IRepository<CollectionRecord> _collectionRecords;
    private readonly IRepository<Game> _games;
    private readonly IRepository<User> _users;
    private readonly ClubRules _clubRules;
    private readonly IClock _clock;

    public LoanService(IRepository<Loan> loans, IRepository<LoanRequest> requests, IRepository<CollectionRecord> collectionRecords,
        IRepository<Game> games, IRepository<User> users, ClubRules clubRules, IClock clock)
    {
        _loans = loans;
        _requests = requests;
        _collectionRecords = collectionRecords;
        _games = games;
        _users = users;
        _clubRules = clubRules;
        _clock = clock;
    }

    // De eigenaar zet een goedgekeurde aanvraag om in een lening die vandaag begint.
    // null = onbekende aanvraag, of het spel van de doos is verwijderd (404), net als bij goedkeuren.
    public async Task<LoanDto?> StartAsync(int requestId, int currentUserId, DateOnly dueDate)
    {
        var request = await _requests.GetByIdAsync(requestId);
        if (request is null) return null;

        // Bestaat altijd: CollectionRecordId is een verplichte foreign key (cascade delete).
        var collectionRecord = (await _collectionRecords.GetByIdAsync(request.CollectionRecordId))!;
        // GameId is geen foreign key: het spel kan verwijderd zijn.
        var game = await _games.GetByIdAsync(collectionRecord.GameId);
        if (game is null) return null;

        // Eerst de eigenaar controleren, zodat een ander niets te weten komt over de status van de aanvraag.
        if (collectionRecord.UserId != currentUserId)
            throw new ForbiddenException("Alleen de eigenaar van de doos kan een lening starten.");

        if (request.Status != LoanRequestStatus.Approved)
            throw new ValidationFailedException(nameof(LoanRequest.Status), "Alleen een goedgekeurde aanvraag kan een lening worden.");

        var earlierLoans = await _loans.FindAsync(loan => loan.CollectionRecordId == collectionRecord.Id);
        if (earlierLoans.Any(loan => loan.ReturnedOn is null))
            throw new ValidationFailedException(nameof(Loan.CollectionRecordId), BoxIsLentMessage);
        if (earlierLoans.Any(loan => loan.LoanRequestId == request.Id))
            throw new ValidationFailedException(nameof(Loan.LoanRequestId), "Deze aanvraag is al een keer een lening geworden.");

        var startDate = _clock.Today;
        if (!_clubRules.IsLoanDueDateAllowed(startDate, dueDate))
            throw new ValidationFailedException(nameof(Loan.DueDate),
                $"De inleverdatum moet na vandaag liggen en mag maximaal {_clubRules.MaxLoanDays} dagen na vandaag zijn.");

        var loan = new Loan
        {
            LoanRequestId = request.Id,
            CollectionRecordId = collectionRecord.Id,
            BorrowerId = request.UserId,
            StartDate = startDate,
            DueDate = dueDate
        };
        _loans.Add(loan);
        try
        {
            await _loans.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is SqliteException { SqliteExtendedErrorCode: SqliteUniqueConstraintError })
        {
            // Twee gelijktijdige verzoeken: de unieke index houdt de tweede tegen.
            throw new ValidationFailedException(nameof(Loan.CollectionRecordId), BoxIsLentMessage);
        }

        // Bestaan altijd: verplichte foreign keys (cascade delete).
        var owner = (await _users.GetByIdAsync(collectionRecord.UserId))!;
        var borrower = (await _users.GetByIdAsync(request.UserId))!;
        return ToDto(loan, game, owner, borrower);
    }

    private static LoanDto ToDto(Loan loan, Game game, User owner, User borrower) => new()
    {
        Id = loan.Id,
        LoanRequestId = loan.LoanRequestId,
        CollectionRecordId = loan.CollectionRecordId,
        Game = new LendingGameDto { Id = game.Id, Title = game.Title, ImageUrl = game.ImageUrl },
        Owner = new BoxOwnerDto { Id = owner.Id, Name = owner.Name },
        Borrower = new LoanRequesterDto { Id = borrower.Id, Name = borrower.Name },
        StartDate = loan.StartDate,
        DueDate = loan.DueDate,
        IsExtended = loan.IsExtended,
        ReturnedOn = loan.ReturnedOn
    };
}
