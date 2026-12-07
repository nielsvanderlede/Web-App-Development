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
    public DbSet<Box> Boxes => Set<Box>();
    public DbSet<SignUp> SignUps => Set<SignUp>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Wish>()
            .HasIndex(wish => new { wish.UserId, wish.GameId })
            .IsUnique()
            .HasFilter("IsOpen = 1");

        modelBuilder.Entity<SignUp>()
            .HasIndex(s => new { s.SessionId, s.MemberId })
            .IsUnique();
    }
}
