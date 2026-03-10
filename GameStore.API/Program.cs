using GameStore.API.Data;
using GameStore.API.Endpoints;
using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

/// <summary>
/// Main entry point for the GameStore API application.
/// Configures services, databases, and API endpoints.
/// </summary>
var builder = WebApplication.CreateBuilder(args);

// --- Rate Limiting ---
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    // (GET)
    options.AddFixedWindowLimiter("read", config =>
    {
        config.PermitLimit = 30;
        config.Window = TimeSpan.FromMinutes(1);
        config.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
        config.QueueLimit = 5;
    });

    // (POST, PUT, DELETE)
    options.AddFixedWindowLimiter("write", config =>
    {
        config.PermitLimit = 10;
        config.Window = TimeSpan.FromMinutes(1);
        config.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
        config.QueueLimit = 2;
    });
});

// Register services
builder.Services.AddValidation();
builder.AddGameStoreDb();

var app = builder.Build();

app.UseRateLimiter();

// Map API endpoints
app.MapGamesEndpoints();
app.MapGenresEndpoints();

// Apply pending database migrations
app.MigrateDb();

// Start the application
app.Run();
