using GameShelf.Api.Data;
using GameShelf.Api.Dtos;
using GameShelf.Api.Exceptions;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Tests;

// Wie mag een sessie annuleren of wijzigen? Draait op een SQLite-database in het geheugen.
public sealed class SessionPermissionTests : IDisposable
{
    private const int HostId = 1;
    private const int OtherMemberId = 2;
    private const int SessionId = 1;

    private readonly SqliteConnection _connection = new("Data Source=:memory:");
    private readonly AppDbContext _context;
    private readonly SessionService _service;

    public SessionPermissionTests()
    {
        _connection.Open();
        _context = new AppDbContext(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_connection).Options);
        _context.Database.EnsureCreated();
        _context.Users.AddRange(
            new User { Id = HostId, Name = "Host", Email = "host@example.com" },
            new User { Id = OtherMemberId, Name = "Ander lid", Email = "ander@example.com" });
        _context.Sessions.Add(new Session { Id = SessionId, Title = "Catan", HostId = HostId });
        _context.SignUps.Add(new SignUp { SessionId = SessionId, MemberId = HostId, Status = SignUpStatusType.Confirmed });
        _context.SaveChanges();
        _service = new SessionService(new Repository<Session>(_context), new Repository<SignUp>(_context));
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
    }

    [Theory]
    [InlineData(HostId, false)]
    [InlineData(OtherMemberId, true)]
    public async Task HostAndCommitteeCanCancel(int userId, bool isCommittee)
    {
        var cancelled = await _service.CancelAsync(SessionId, userId, isCommittee);

        Assert.Equal(StatusTypes.ARCHIVED, cancelled!.Status);
    }

    [Fact]
    public async Task OtherMemberCannotCancel()
    {
        await Assert.ThrowsAsync<ForbiddenException>(() => _service.CancelAsync(SessionId, OtherMemberId, isCommittee: false));

        Assert.Equal(StatusTypes.ACTIVE, (await _context.Sessions.SingleAsync()).Status);
    }

    [Fact]
    public async Task CancellingUnknownSessionReturnsNull()
    {
        Assert.Null(await _service.CancelAsync(999, OtherMemberId, isCommittee: true));
    }

    [Fact]
    public async Task HostCanUpdate()
    {
        var updated = await _service.UpdateAsync(SessionId, Update("Nieuwe titel"), HostId);

        Assert.Equal("Nieuwe titel", updated!.Title);
    }

    [Fact]
    public async Task OtherMemberCannotUpdate()
    {
        await Assert.ThrowsAsync<ForbiddenException>(() => _service.UpdateAsync(SessionId, Update("Gekaapt"), OtherMemberId));

        Assert.Equal("Catan", (await _context.Sessions.SingleAsync()).Title);
    }

    private static UpdateSessionDto Update(string title) => new() { Title = title, HostId = HostId };
}
