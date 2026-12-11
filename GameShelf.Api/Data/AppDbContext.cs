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
    public DbSet<Box> Boxes => Set<Box>();
    public DbSet<SignUp> SignUps => Set<SignUp>();
    public DbSet<LoanRequest> LoanRequests => Set<LoanRequest>();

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
            .HasIndex(request => new { request.BoxId, request.UserId })
            .IsUnique()
            .HasFilter("Status = 0");
    }
}
