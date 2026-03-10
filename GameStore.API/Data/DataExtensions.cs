using GameStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.API.Data;

/// <summary>
/// Extension methods for configuring data access services and database operations.
/// </summary>
public static class DataExtensions
{
    /// <summary>
    /// Applies pending database migrations to create or update the database schema.
    /// Creates a new service scope to access the database context.
    /// </summary>
    /// <param name="app">The WebApplication instance.</param>
    public static void MigrateDb(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<GameStoreContext>();
        dbContext.Database.Migrate();
    }

    /// <summary>
    /// Configures SQLite as the database provider and registers the GameStore context.
    /// Automatically seeds default genres if the Genres table is empty.
    /// </summary>
    /// <param name="builder">The WebApplicationBuilder instance.</param>
    public static void AddGameStoreDb(this WebApplicationBuilder builder)
    {
        // Retrieve the connection string from configuration
        var connString = builder.Configuration.GetConnectionString("GameStore");
        
        // Register the DbContext with SQLite provider and seed data
        builder.Services.AddSqlite<GameStoreContext>(
            connString,
            optionsAction: options => options.UseSeeding((context, _) =>
            {
                // Seed default genres only if the table is empty
                if (!context.Set<Genre>().Any())
                {
                    context.Set<Genre>().AddRange(
                        new Genre { Name = "Fighting" },
                        new Genre { Name = "RPG" },
                        new Genre { Name = "Platformer" },
                        new Genre { Name = "Racing" },
                        new Genre { Name = "Sports" }
                    );

                    context.SaveChanges();
                }
            })
        );
    }

}
