using GameStore.API.Data;
using GameStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.API.Tests.Helpers;

/// <summary>
/// Helper class to create and manage test database contexts.
/// Provides an in-memory SQLite database for integration testing.
/// </summary>
public static class TestDatabaseHelper
{
    /// <summary>
    /// Creates an in-memory database context for testing purposes.
    /// Each call creates a new isolated database instance.
    /// </summary>
    /// <returns>A configured GameStoreContext with in-memory SQLite database.</returns>
    public static GameStoreContext CreateTestDbContext()
    {
        var options = new DbContextOptionsBuilder<GameStoreContext>()
            .UseSqlite("Data Source=:memory:")
            .Options;

        var context = new GameStoreContext(options);
        context.Database.OpenConnection();
        context.Database.EnsureCreated();

        return context;
    }

    /// <summary>
    /// Seeds the test database with sample data.
    /// </summary>
    /// <param name="context">The database context to seed.</param>
    public static async Task SeedTestDataAsync(GameStoreContext context)
    {
        var genres = new List<Genre>
        {
            new Genre { Id = 1, Name = "RPG" },
            new Genre { Id = 2, Name = "Action" },
            new Genre { Id = 3, Name = "Adventure" },
            new Genre { Id = 4, Name = "Sports" }
        };

        var games = new List<Game>
        {
            new Game
            {
                Id = 1,
                Name = "The Witcher 3",
                GenreId = 1,
                Price = 59.99m,
                ReleaseDate = new DateOnly(2015, 5, 19),
                Genre = genres[0]
            },
            new Game
            {
                Id = 2,
                Name = "Elden Ring",
                GenreId = 1,
                Price = 59.99m,
                ReleaseDate = new DateOnly(2022, 2, 25),
                Genre = genres[0]
            },
            new Game
            {
                Id = 3,
                Name = "Cyberpunk 2077",
                GenreId = 2,
                Price = 49.99m,
                ReleaseDate = new DateOnly(2020, 12, 10),
                Genre = genres[1]
            }
        };

        await context.Genres.AddRangeAsync(genres);
        await context.Games.AddRangeAsync(games);
        await context.SaveChangesAsync();
    }

    /// <summary>
    /// Clears all data from the test database.
    /// </summary>
    /// <param name="context">The database context to clear.</param>
    public static async Task ClearDatabaseAsync(GameStoreContext context)
    {
        context.Games.RemoveRange(context.Games);
        context.Genres.RemoveRange(context.Genres);
        await context.SaveChangesAsync();
    }
}
