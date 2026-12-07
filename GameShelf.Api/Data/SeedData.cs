using GameShelf.Api.Models;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;

namespace GameShelf.Api.Data;

public static class SeedData
{

    public static async Task InitializeAsync(WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        await AddUserAsync(context, "gebruiker", "gebruiker@gmail.com", "wachtwoord", Roles.Member);
        await AddUserAsync(context, "beheerder", "beheerder@gmail.com", "wachtwoord", Roles.Manager);

        if (await context.Games.AnyAsync())
        {

        }
        else
        {
            AddGames(context);
        }

        //eerst nieuwe games opslaan, voor de id
        await context.SaveChangesAsync();
        if (!await context.Wishes.AnyAsync())
        {
            await AddWishesAsync(context);
        }

        if (!await context.Boxes.AnyAsync())
        {
            await AddBoxesAsync(context);
        }

        if (!await context.Shelves.AnyAsync())
        {
            AddShelves(context);
        }

        if (!await context.LoanRequests.AnyAsync())
        {
            await AddLoanRequestsAsync(context);
        }

        if (!await context.CollectionRecords.AnyAsync())
        {
        AddCollectionRecords(context);
        }

        await context.SaveChangesAsync();
    }

    // Per e-mailadres, zodat een bestaande database er ook de manager bij krijgt.
    private static async Task AddUserAsync(AppDbContext context, string name, string email, string password, string role)
    {
        if (await context.Users.AnyAsync(u => u.Email == email)) return;

        context.Users.Add(new User
        {
            Name = name,
            Email = email,
            Password = BCrypt.Net.BCrypt.HashPassword(password),
            Role = role
        });
        await context.SaveChangesAsync();
    }

    public static async Task AddWishesAsync(AppDbContext context)
    {
        // Gebruik bestaande gebruiker en spellen
        var user = await context.Users.FirstOrDefaultAsync(u => u.Email == "gebruiker@gmail.com");
        var catan = await context.Games.FirstOrDefaultAsync(g => g.Title == "Catan");
        var wingspan = await context.Games.FirstOrDefaultAsync(g => g.Title == "Wingspan");
        if (user is null || catan is null || wingspan is null) return;

        context.Wishes.AddRange(
            new Wish
            {
                UserId = user.Id,
                GameId = catan.Id,
                Priority = WishPriority.High,
                Condition = WishCondition.New,
                Edition = WishEdition.Dutch
            },
            new Wish
            {
                UserId = user.Id,
                GameId = wingspan.Id,
                Priority = WishPriority.Low,
                Condition = WishCondition.LikeNew,
                Edition = WishEdition.English
            }
        );
        await context.SaveChangesAsync();
    }

    // Een paar dozen op de uitleenlijst, van verschillende leden.
    public static async Task AddBoxesAsync(AppDbContext context)
    {
        var member = await context.Users.FirstOrDefaultAsync(u => u.Email == "gebruiker@gmail.com");
        var manager = await context.Users.FirstOrDefaultAsync(u => u.Email == "beheerder@gmail.com");
        var catan = await context.Games.FirstOrDefaultAsync(g => g.Title == "Catan");
        var pandemic = await context.Games.FirstOrDefaultAsync(g => g.Title == "Pandemic");
        var root = await context.Games.FirstOrDefaultAsync(g => g.Title == "Root");
        if (member is null || manager is null || catan is null || pandemic is null || root is null) return;

        context.Boxes.AddRange(
            new Box
            {
                UserId = member.Id,
                GameId = catan.Id,
                Condition = "Tien jaar oud, doos ingedeukt, alles compleet."
            },
            new Box
            {
                UserId = member.Id,
                GameId = pandemic.Id,
                Condition = "Zo goed als nieuw, één keer gespeeld."
            },
            new Box
            {
                UserId = manager.Id,
                GameId = root.Id,
                Condition = "Hoeken van de doos versleten, kaarten in sleeves."
            }
        );
        await context.SaveChangesAsync();
    }

    // Een paar aanvragen op de geseede dozen, telkens voor de doos van het andere lid.
    public static async Task AddLoanRequestsAsync(AppDbContext context)
    {
        var member = await context.Users.FirstOrDefaultAsync(u => u.Email == "gebruiker@gmail.com");
        var manager = await context.Users.FirstOrDefaultAsync(u => u.Email == "beheerder@gmail.com");
        if (member is null || manager is null) return;

        var catanBox = await context.Boxes.FirstOrDefaultAsync(b => b.UserId == member.Id && b.Game.Title == "Catan");
        var pandemicBox = await context.Boxes.FirstOrDefaultAsync(b => b.UserId == member.Id && b.Game.Title == "Pandemic");
        var rootBox = await context.Boxes.FirstOrDefaultAsync(b => b.UserId == manager.Id && b.Game.Title == "Root");
        if (catanBox is null || pandemicBox is null || rootBox is null) return;

        var now = DateTime.UtcNow;
        context.LoanRequests.AddRange(
            new LoanRequest
            {
                BoxId = rootBox.Id,
                UserId = member.Id,
                Status = LoanRequestStatus.Pending,
                CreatedAt = now.AddDays(-1)
            },
            new LoanRequest
            {
                BoxId = pandemicBox.Id,
                UserId = manager.Id,
                Status = LoanRequestStatus.Pending,
                CreatedAt = now.AddDays(-2)
            },
            new LoanRequest
            {
                BoxId = catanBox.Id,
                UserId = manager.Id,
                Status = LoanRequestStatus.Rejected,
                CreatedAt = now.AddDays(-5)
            }
        );
        await context.SaveChangesAsync();
    }

    public static void AddGames(AppDbContext context)
    {
        context.Games.AddRange(
            new Game
            {
                Title = "Catan",
                Description = "Verzamel grondstoffen, handel met andere spelers en bouw nederzettingen en wegen op het eiland Catan.",
                Publisher = "999 Games",
                Year = 1995,
                Categories = ["Familie", "Strategie"],
                ImageUrl = "/assets/images/games/catan.jpg",
                MinPlayers = 3,
                MaxPlayers = 4,
                PlayingTime = "60-90 min",
                Rating = 4
            },
            new Game
            {
                Title = "Ticket to Ride: Europa",
                Description = "Bouw treinverbindingen dwars door Europese steden, doorkruis tunnels en voltooi bestemmingskaarten.",
                Publisher = "Days of Wonder",
                Year = 2005,
                Categories = ["Familie", "Strategie"],
                ImageUrl = "/assets/images/games/ticket-to-ride.jpg",
                MinPlayers = 2,
                MaxPlayers = 5,
                PlayingTime = "30-60 min",
                Rating = 5
            },
            new Game
            {
                Title = "Wingspan",
                Description = "Lok de meest bijzondere vogels naar je natuurreservaat en bouw krachtige kettingreacties met voedsel en eieren.",
                Publisher = "999 Games",
                Year = 2019,
                Categories = ["Engine-building", "Strategie"],
                ImageUrl = "/assets/images/games/wingspan.jpg",
                MinPlayers = 1,
                MaxPlayers = 5,
                PlayingTime = "40-70 min",
                Rating = 5
            },
            new Game
            {
                Title = "Pandemic",
                Description = "Werk nauw samen als een internationaal team van experts om de uitbraak van vier dodelijke virussen te stoppen.",
                Publisher = "Z-Man Games",
                Year = 2008,
                Categories = ["Coöperatief", "Strategie"],
                ImageUrl = "/assets/images/games/pandemic.jpg",
                MinPlayers = 2,
                MaxPlayers = 4,
                PlayingTime = "45 min",
                Rating = 4
            },
            new Game
            {
                Title = "7 Wonders",
                Description = "Leid een antieke beschaving, ontwikkel wetenschap, versterk je leger en bouw monumentale wereldwonderen.",
                Publisher = "Repos Production",
                Year = 2010,
                Categories = ["Kaartdraft", "Strategie"],
                ImageUrl = "/assets/images/games/7-wonders.jpg",
                MinPlayers = 3,
                MaxPlayers = 7,
                PlayingTime = "30 min",
                Rating = 5
            },
            new Game
            {
                Title = "Root",
                Description = "Een asymmetrische strijd om heerschappij in het bos waarin elke speler met totaal verschillende regels speelt.",
                Publisher = "Leder Games",
                Year = 2018,
                Categories = ["Asymmetrisch", "Strategie"],
                ImageUrl = "/assets/images/games/root.jpg",
                MinPlayers = 2,
                MaxPlayers = 4,
                PlayingTime = "60-90 min",
                Rating = 5
            },
            new Game
            {
                Title = "Azul",
                Description = "Kies tactisch gekleurde keramieken tegels en betegel de muren van het koninklijk paleis van Evora.",
                Publisher = "Next Move Games",
                Year = 2017,
                Categories = ["Abstract", "Familie"],
                ImageUrl = "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&auto=format&fit=crop",
                MinPlayers = 2,
                MaxPlayers = 4,
                PlayingTime = "30-45 min",
                Rating = 5
            },
            new Game
            {
                Title = "Everdell",
                Description = "Plaats werkers en verzamel grondstoffen om een betoverend dorp vol dieren en gebouwen op te bouwen.",
                Publisher = "Starling Games",
                Year = 2018,
                Categories = ["Worker Placement", "Engine-building"],
                ImageUrl = "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=600&auto=format&fit=crop",
                MinPlayers = 1,
                MaxPlayers = 4,
                PlayingTime = "40-80 min",
                Rating = 5
            },
            new Game
            {
                Title = "Terraforming Mars",
                Description = "Leid een megacorporatie en maak Mars leefbaar door temperatuur, zuurstof en oceanen te reguleren.",
                Publisher = "FryxGames",
                Year = 2016,
                Categories = ["Engine-building", "Strategie"],
                ImageUrl = "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?w=600&auto=format&fit=crop",
                MinPlayers = 1,
                MaxPlayers = 5,
                PlayingTime = "90-120 min",
                Rating = 5
            },
            new Game
            {
                Title = "Scythe",
                Description = "Produceer grondstoffen, bouw indrukwekkende mechs en domineer Oost-Europa in een alternatieve jaren '20 realiteit.",
                Publisher = "Stonemaier Games",
                Year = 2016,
                Categories = ["Strategie", "Engine-building"],
                ImageUrl = "https://images.unsplash.com/photo-1585504198199-20277593c94f?w=600&auto=format&fit=crop",
                MinPlayers = 1,
                MaxPlayers = 5,
                PlayingTime = "90-115 min",
                Rating = 5
            },
            new Game
            {
                Title = "Cascadia",
                Description = "Leg leefgebiedtegels neer en plaats wilde dieren om harmonieuze ecosystemen te vormen in het noordwesten van Amerika.",
                Publisher = "White Goblin Games",
                Year = 2021,
                Categories = ["Abstract", "Familie"],
                ImageUrl = "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600&auto=format&fit=crop",
                MinPlayers = 1,
                MaxPlayers = 4,
                PlayingTime = "30-45 min",
                Rating = 4
            },
            new Game
            {
                Title = "Agricola",
                Description = "Begin met een bescheiden boerderij, breid je weides en akkers uit en zorg voor genoeg voedsel voor je groeiende gezin.",
                Publisher = "999 Games",
                Year = 2007,
                Categories = ["Worker Placement", "Strategie"],
                ImageUrl = "https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?w=600&auto=format&fit=crop",
                MinPlayers = 1,
                MaxPlayers = 4,
                PlayingTime = "30-120 min",
                Rating = 4
            },
            new Game
            {
                Title = "The Crew: Missie Diepzee",
                Description = "Werk stilzwijgend en efficiënt samen om uitdagende taken en diepzeemissies in dit slagenspel te volbrengen.",
                Publisher = "999 Games",
                Year = 2021,
                Categories = ["Coöperatief", "Kaartdraft"],
                ImageUrl = "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=600&auto=format&fit=crop",
                MinPlayers = 2,
                MaxPlayers = 5,
                PlayingTime = "20 min",
                Rating = 4
            },
            new Game
            {
                Title = "Carcassonne",
                Description = "Plaats tegels om middeleeuwse steden, wegen en kloosters te bouwen en scoor punten met je meeple volgelingen.",
                Publisher = "999 Games",
                Year = 2000,
                Categories = ["Familie", "Strategie"],
                ImageUrl = "/assets/images/games/catan.jpg",
                MinPlayers = 2,
                MaxPlayers = 5,
                PlayingTime = "35-45 min",
                Rating = 4
            }
        );
    }

    public static void AddShelves(AppDbContext context)
    {
        context.Shelves.AddRange(
            new Shelf
            {
                Title = "Plank 1",
                ImageUrl = String.Empty,
                UserId = 1
            },
            new Shelf
            {
                Title = "Plank 2",
                ImageUrl = String.Empty,
                UserId = 1
            },
            new Shelf
            {
                Title = "Plank 3",
                ImageUrl = String.Empty,
                UserId = 1
            },
            new Shelf
            {
                Title = "Plank 4",
                ImageUrl = String.Empty,
                UserId = 1
            },
            new Shelf
            {
                Title = "Plank 5",
                ImageUrl = String.Empty,
                UserId = 1
            },
            new Shelf
            {
                Title = "Plank 6",
                ImageUrl = String.Empty,
                UserId = 1
            }
        );
        context.SaveChangesAsync();
    }

    public static void AddCollectionRecords(AppDbContext context)
    {
        context.CollectionRecords.AddRange(
            new CollectionRecord
            {
                GameId = 1,
                ShelfId = 1,
                Condition = Condition.NEW,
                Status = Status.NOT_PLAYED,
                NumberOfPlays = 0,
                Note = "Note 1"
            },
            new CollectionRecord
            {
                GameId = 2,
                ShelfId = 2,
                Condition = Condition.NEW,
                Status = Status.NOT_PLAYED,
                NumberOfPlays = 0,
                Note = "Note 2"
            },
            new CollectionRecord
            {
                GameId = 3,
                ShelfId = 3,
                Condition = Condition.GOOD_AS_NEW,
                Status = Status.IN_PROGRESS,
                NumberOfPlays = 0,
                Note = "Note 3"
            },
            new CollectionRecord
            {
                GameId = 4,
                ShelfId = 4,
                Condition = Condition.GOOD_AS_NEW,
                Status = Status.IN_PROGRESS,
                NumberOfPlays = 0,
                Note = "Note 4"
            },
            new CollectionRecord
            {
                GameId = 5,
                ShelfId = 5,
                Condition = Condition.BAD,
                Status = Status.PLAYED,
                NumberOfPlays = 0,
                Note = "Note 5"
            },
            new CollectionRecord
            {
                GameId = 6,
                ShelfId = 6,
                Condition = Condition.BAD,
                Status = Status.PLAYED,
                NumberOfPlays = 0,
                Note = "Note 6"
            }
        );
    }
}
