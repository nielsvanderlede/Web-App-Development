using GameShelf.Api.Data;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using GameShelf.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
builder.Services.AddScoped<IUserRepository, UserRepository>();

builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();
builder.Services.AddScoped<IGameService, GameService>();
builder.Services.AddScoped<IShelfService, ShelfService>();
builder.Services.AddScoped<ISessionService, SessionService>();
builder.Services.AddScoped<IWishService, WishService>();
builder.Services.AddScoped<ICollectionRecordService, CollectionRecordService>();
builder.Services.AddControllers(options =>
    options.Filters.Add<GameShelf.Api.Filters.ApiExceptionFilter>())
    .AddJsonOptions(o =>
    {
        o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Allow the Vite dev server (frontend-app) to call this API from the browser.
const string FrontendCorsPolicy = "Frontend";
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCorsPolicy, policy =>
        policy.WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();

await SeedData.InitializeAsync(app);

app.UseCors(FrontendCorsPolicy);

app.MapControllers();

app.Run();
