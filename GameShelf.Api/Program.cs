using System.Text;
using System.Text.Json.Serialization;
using GameShelf.Api.Data;
using GameShelf.Api.Models;
using GameShelf.Api.Repositories;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddSingleton<ClubRules>();
builder.Services.AddSingleton<IClock, SystemClock>();

builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddScoped<IGameService, GameService>();
builder.Services.AddScoped<IShelfService, ShelfService>();
builder.Services.AddScoped<ISessionService, SessionService>();
builder.Services.AddScoped<IWishService, WishService>();
builder.Services.AddScoped<IOfferService, OfferService>();
builder.Services.AddScoped<ICollectionRecordService, CollectionRecordService>();
builder.Services.AddScoped<ISignUpService, SignUpService>();
builder.Services.AddScoped<ILoanRequestService, LoanRequestService>();
builder.Services.AddScoped<ILoanService, LoanService>();
builder.Services.AddControllers(options =>
    options.Filters.Add<GameShelf.Api.Filters.ApiExceptionFilter>())
    .AddJsonOptions(o =>
    {
        o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Allow the Vite dev server (frontend-app) to call this API from the browser.
// AllowAnyHeader includes the Authorization header that carries the token.
// No AllowCredentials needed: the token is sent as a header, not as a cookie.
const string FrontendCorsPolicy = "Frontend";
var frontendUrl = builder.Configuration["Frontend:Url"] ?? "http://localhost:5173";
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCorsPolicy, policy =>
        policy.WithOrigins(frontendUrl)
            .AllowAnyHeader()
            .AllowAnyMethod());
});

// Authentication: every request may carry "Authorization: Bearer <token>".
// The middleware checks the signature and the expiry time, and turns the claims into HttpContext.User.
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Missing configuration value Jwt:Key");
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
        // ValidateLifetime is true by default: an expired token gives 401.
        // By default 5 minutes of clock skew are tolerated; this server both issues and
        // checks the token, so there is no skew to allow for: expired means expired.
        ClockSkew = TimeSpan.Zero
    });
builder.Services.AddAuthorization();

var app = builder.Build();

await SeedData.InitializeAsync(app);

// Order matters: CORS first (so 401 responses also get CORS headers),
// then "who are you?" (authentication), then "are you allowed?" (authorization).
app.UseCors(FrontendCorsPolicy);
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
