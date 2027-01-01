using GameShelf.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GameShelf.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
    public DbSet<Game> Games => Set<Game>();
    public DbSet<Shelf> Shelves => Set<Shelf>();
    public DbSet<Session> Sessions => Set<Session>();
    public DbSet<Wish> Wishes => Set<Wish>();
    public DbSet<Offer> Offers => Set<Offer>();
    public DbSet<CollectionRecord> CollectionRecords => Set<CollectionRecord>();
    public DbSet<SignUp> SignUps => Set<SignUp>();
    public DbSet<LoanRequest> LoanRequests => Set<LoanRequest>();
    public DbSet<Loan> Loans => Set<Loan>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Wish>()
            .HasIndex(wish => new { wish.UserId, wish.GameId })
            .IsUnique()
            .HasFilter("IsOpen = 1");

        modelBuilder.Entity<SignUp>()
            .HasIndex(s => new { s.SessionId, s.MemberId })
            .IsUnique();
        // Maximaal één openstaande aanvraag per doos per lid (Status 0 = Pending).
        modelBuilder.Entity<LoanRequest>()
            .HasIndex(request => new { request.CollectionRecordId, request.UserId })
            .IsUnique()
            .HasFilter("Status = 0");

        // Maximaal één lopende lening per doos.
        modelBuilder.Entity<Loan>()
            .HasIndex(loan => loan.CollectionRecordId)
            .IsUnique()
            .HasFilter("ReturnedOn IS NULL");

        // Een aanvraag levert hooguit één lening op, ook nadat de doos terug is.
        modelBuilder.Entity<Loan>()
            .HasIndex(loan => loan.LoanRequestId)
            .IsUnique();
    }
}
