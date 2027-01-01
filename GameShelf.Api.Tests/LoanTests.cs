using GameShelf.Api.Data;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace GameShelf.Api.Tests;

// Lening starten (#116). Tegen een echte SQLite-database in het geheugen,
// zodat ook de foreign keys en unieke indexen meedoen.
public sealed class LoanTests : IDisposable
{
    private const int OwnerId = 1;
    private const int BorrowerId = 2;
    private const int OtherMemberId = 3;
    private const int BoxId = 1;
    private const int MaxLoanDays = 14;

    private static readonly DateOnly Today = new(2026, 12, 1);
    private static readonly DateOnly LastAllowedDay = new(2026, 12, 15);

    private readonly SqliteConnection _connection = new("Data Source=:memory:");
    private readonly AppDbContext _context;
    private readonly LoanService _service;

    public LoanTests()
    {
        _connection.Open();
        _context = new AppDbContext(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_connection).Options);
        _context.Database.EnsureCreated();
        _context.Users.AddRange(CreateUser(OwnerId), CreateUser(BorrowerId), CreateUser(OtherMemberId));
        _context.Games.Add(new Game { Id = 1, Title = "Catan" });
        _context.Shelves.Add(new Shelf { Id = 1, Title = "Plank", ImageUrl = "", UserId = OwnerId });
        _context.CollectionRecords.Add(new CollectionRecord { Id = BoxId, UserId = OwnerId, GameId = 1, ShelfId = 1, Note = "" });
        _context.SaveChanges();

        _service = new LoanService(new Repository<Loan>(_context), new Repository<LoanRequest>(_context),
            new Repository<CollectionRecord>(_context), new Repository<Game>(_context), new Repository<User>(_context),
            CreateRules(), new FixedClock(Today));
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
    }

    [Fact]
    public async Task DueDateOnLastAllowedDayStartsLoan()
    {
        var request = AddRequest(LoanRequestStatus.Approved);

        await _service.StartAsync(request.Id, OwnerId, LastAllowedDay);

        var loan = Assert.Single(_context.Loans.AsNoTracking());
        Assert.Equal(request.Id, loan.LoanRequestId);
        Assert.Equal(BoxId, loan.CollectionRecordId);
        Assert.Equal(BorrowerId, loan.BorrowerId);
        Assert.Equal(Today, loan.StartDate);
        Assert.Equal(LastAllowedDay, loan.DueDate);
        Assert.False(loan.IsExtended);
        Assert.Null(loan.ReturnedOn);
    }

    [Fact]
    public async Task DueDateDayAfterLastAllowedDayIsRefused()
    {
        var request = AddRequest(LoanRequestStatus.Approved);

        await AssertRefusedAsync("DueDate", request.Id, LastAllowedDay.AddDays(1));
        Assert.Empty(_context.Loans);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-1)]
    public async Task DueDateNotAfterStartDateIsRefused(int daysFromStart)
    {
        var request = AddRequest(LoanRequestStatus.Approved);

        await AssertRefusedAsync("DueDate", request.Id, Today.AddDays(daysFromStart));
        Assert.Empty(_context.Loans);
    }

    [Fact]
    public async Task LentOutBoxCannotGetSecondLoan()
    {
        AddLoan(AddRequest(LoanRequestStatus.Approved), returnedOn: null);
        var second = AddRequest(LoanRequestStatus.Approved, OtherMemberId);

        await AssertRefusedAsync("CollectionRecordId", second.Id, LastAllowedDay);
        Assert.Single(_context.Loans);
    }

    [Fact]
    public async Task ReturnedBoxCanBeLentAgain()
    {
        AddLoan(AddRequest(LoanRequestStatus.Approved), returnedOn: Today);
        var second = AddRequest(LoanRequestStatus.Approved, OtherMemberId);

        await _service.StartAsync(second.Id, OwnerId, LastAllowedDay);

        Assert.Equal(2, _context.Loans.Count());
    }

    [Fact]
    public async Task RequestCannotStartSecondLoanAfterReturn()
    {
        var request = AddRequest(LoanRequestStatus.Approved);
        AddLoan(request, returnedOn: Today);

        await AssertRefusedAsync("LoanRequestId", request.Id, LastAllowedDay);
        Assert.Single(_context.Loans);
    }

    [Theory]
    [InlineData(LoanRequestStatus.Pending)]
    [InlineData(LoanRequestStatus.Rejected)]
    public async Task RequestThatIsNotApprovedIsRefused(LoanRequestStatus status)
    {
        var request = AddRequest(status);

        await AssertRefusedAsync("Status", request.Id, LastAllowedDay);
        Assert.Empty(_context.Loans);
    }

    [Theory]
    [InlineData(BorrowerId)]
    [InlineData(OtherMemberId)]
    public async Task OnlyOwnerCanStartLoan(int userId)
    {
        var request = AddRequest(LoanRequestStatus.Approved);

        await Assert.ThrowsAsync<ForbiddenException>(() => _service.StartAsync(request.Id, userId, LastAllowedDay));
        Assert.Empty(_context.Loans);
    }

    [Fact]
    public async Task UnknownRequestGivesNull()
        => Assert.Null(await _service.StartAsync(999, OwnerId, LastAllowedDay));

    // Vangnet voor twee gelijktijdige verzoeken, die allebei langs de controle in de service komen.
    [Fact]
    public void DatabaseRefusesTwoOpenLoansForOneBox()
    {
        AddLoan(AddRequest(LoanRequestStatus.Approved), returnedOn: null);
        var second = AddRequest(LoanRequestStatus.Approved, OtherMemberId);

        Assert.Throws<DbUpdateException>(() => AddLoan(second, returnedOn: null));
    }

    [Theory]
    [InlineData(false, false)]
    [InlineData(true, true)]
    public async Task LendingListShowsWhetherLoanedBoxIsAvailable(bool isReturned, bool expected)
    {
        AddLoan(AddRequest(LoanRequestStatus.Approved), isReturned ? Today : null);

        Assert.Equal(expected, Assert.Single(await GetLendingListAsync()).IsAvailable);
    }

    [Fact]
    public async Task LendingListShowsBoxWithoutLoanAsAvailable()
        => Assert.True(Assert.Single(await GetLendingListAsync()).IsAvailable);

    // --- helpers ---

    private async Task AssertRefusedAsync(string field, int requestId, DateOnly dueDate)
    {
        var error = await Assert.ThrowsAsync<ValidationFailedException>(() => _service.StartAsync(requestId, OwnerId, dueDate));
        Assert.Equal(field, Assert.Single(error.Errors).Key);
    }

    private Task<List<Dtos.LendingBoxDto>> GetLendingListAsync()
        => new CollectionRecordService(new Repository<CollectionRecord>(_context), new Repository<Shelf>(_context),
            new Repository<Game>(_context), new Repository<User>(_context), new Repository<Loan>(_context)).GetLendingListAsync();

    private LoanRequest AddRequest(LoanRequestStatus status, int userId = BorrowerId)
    {
        var request = new LoanRequest { CollectionRecordId = BoxId, UserId = userId, Status = status, CreatedAt = DateTime.UtcNow };
        _context.LoanRequests.Add(request);
        _context.SaveChanges();
        return request;
    }

    private void AddLoan(LoanRequest request, DateOnly? returnedOn)
    {
        _context.Loans.Add(new Loan
        {
            LoanRequestId = request.Id,
            CollectionRecordId = request.CollectionRecordId,
            BorrowerId = request.UserId,
            StartDate = Today.AddDays(-7),
            DueDate = Today.AddDays(7),
            ReturnedOn = returnedOn
        });
        _context.SaveChanges();
    }

    private static User CreateUser(int id) => new()
    {
        Id = id,
        Name = $"Lid {id}",
        Email = $"lid{id}@example.com",
        Password = "x",
        Role = Roles.Member
    };

    private static ClubRules CreateRules()
    {
        var settings = new Dictionary<string, string?>
        {
            ["ClubSettings:MaxLoanDays"] = $"{MaxLoanDays}",
            ["ClubSettings:OfferValidDays"] = "7"
        };
        return new ClubRules(new ConfigurationBuilder().AddInMemoryCollection(settings).Build());
    }

    private sealed class FixedClock(DateOnly today) : IClock
    {
        public DateOnly Today => today;
    }
}
