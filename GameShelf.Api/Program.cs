using GameShelf.Api.Data;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
builder.Services.AddScoped<IGameService, GameService>();
builder.Services.AddScoped<ISessionService, SessionService>();

builder.Services.AddControllers();

var app = builder.Build();

await SeedData.InitializeAsync(app);

app.MapControllers();

app.Run();
