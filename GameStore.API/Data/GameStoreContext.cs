using GameStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.API.Data;

/// <summary>
/// Entity Framework Core database context for the GameStore application.
/// Manages the Games and Genres entities and their database operations.
/// </summary>
public class GameStoreContext(DbContextOptions<GameStoreContext> options) : DbContext(options)
{
    /// <summary>
    /// Gets the DbSet for Game entities.
    /// </summary>
    public DbSet<Game> Games => Set<Game>();

    /// <summary>
    /// Gets the DbSet for Genre entities.
    /// </summary>
    public DbSet<Genre> Genres => Set<Genre>();
}
