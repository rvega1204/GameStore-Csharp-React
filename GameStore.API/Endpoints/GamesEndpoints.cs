using GameStore.API.Data;
using GameStore.API.Dtos;
using GameStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.API.Endpoints;

/// <summary>
/// Contains all API endpoints related to game operations.
/// Provides CRUD operations for managing games in the database.
/// </summary>
public static class GamesEndpoints
{
    /// <summary>
    /// Name of the GetGame endpoint for URL generation.
    /// </summary>
    const string GetGameEndpointName = "GetGame";

    /// <summary>
    /// Validates that the provided ID is a positive number.
    /// </summary>
    /// <param name="id">The ID to validate.</param>
    /// <returns>BadRequest result if ID is invalid, null if valid.</returns>
    private static IResult? ValidateId(int id)
    {
        if (id <= 0)
            return Results.BadRequest("The game ID must be a positive number");
        return null;
    }

    /// <summary>
    /// Checks if a game exists in the database by ID.
    /// </summary>
    /// <param name="id">The game ID to search for.</param>
    /// <param name="dbContext">The database context.</param>
    /// <returns>The game if found, null otherwise.</returns>
    private static async Task<Game?> GetGameByIdAsync(int id, GameStoreContext dbContext)
    {
        return await dbContext.Games.FindAsync(id);
    }

    /// <summary>
    /// Maps all game-related endpoints to the application.
    /// Registers GET, POST, PUT, and DELETE routes.
    /// </summary>
    /// <param name="app">The WebApplication instance.</param>
    public static void MapGamesEndpoints(this WebApplication app)
    {
        // Create a route group for all /games endpoints
        var group = app.MapGroup("/games");

        // GET /games - Retrieve all games with their genres
        group.MapGet("/", async (GameStoreContext dbContext) =>
        {
            try
            {
                return Results.Ok(await dbContext.Games
                    .Include(game => game.Genre)
                    .Select(game => new GameSummaryDto(
                        game.Id,
                        game.Name,
                        game.Genre!.Name,
                        game.Price,
                        game.ReleaseDate
                    ))
                    .AsNoTracking()
                    .ToListAsync());
            }
            catch (Exception ex)
            {
                return Results.BadRequest($"Error retrieving games: {ex.Message}");
            }
        }).RequireRateLimiting("read");

        // GET /games/{id} - Retrieve a specific game by ID
        group.MapGet("/{id}", async (int id, GameStoreContext dbContext) =>
        {
            try
            {
                var validationResult = ValidateId(id);
                if (validationResult != null) return validationResult;

                var game = await GetGameByIdAsync(id, dbContext);
                return game is null ? Results.NotFound() : Results.Ok(
                    new GameDetailsDto(
                        game.Id,
                        game.Name,
                        game.GenreId,
                        game.Price,
                        game.ReleaseDate
                    )
                );
            }
            catch (Exception ex)
            {
                return Results.BadRequest($"Error retrieving game: {ex.Message}");
            }
        }).WithName(GetGameEndpointName).RequireRateLimiting("read");

        // POST /games - Create a new game
        group.MapPost("/", async (CreateGameDto newGame, GameStoreContext dbContext) =>
        {
            try
            {
                // Create a new game entity from the DTO
                Game game = new()
                {
                    Name = newGame.Name,
                    GenreId = newGame.GenreId,
                    Price = newGame.Price,
                    ReleaseDate = newGame.ReleaseDate
                };

                // Add the game to the database
                dbContext.Games.Add(game);
                await dbContext.SaveChangesAsync();

                // Return the created game with 201 status and location header
                GameDetailsDto gameDto = new(
                   game.Id,
                   game.Name,
                   game.GenreId,
                   game.Price,
                   game.ReleaseDate
                );

                return Results.CreatedAtRoute(GetGameEndpointName, new { id = gameDto.Id }, gameDto);
            }
            catch (Exception ex)
            {
                return Results.BadRequest($"Error creating game: {ex.Message}");
            }
        }).RequireRateLimiting("write");

        // PUT /games/{id} - Update an existing game
        group.MapPut("/{id}", async (int id, UpdateGameDto updateGame, GameStoreContext dbContext) =>
        {
            try
            {
                var validationResult = ValidateId(id);
                if (validationResult != null) return validationResult;

                // Find the game to update
                var existingGame = await GetGameByIdAsync(id, dbContext);
                if (existingGame is null) return Results.NotFound("The game does not exist");

                // Update all properties from the DTO
                existingGame.Name = updateGame.Name;
                existingGame.GenreId = updateGame.GenreId;
                existingGame.Price = updateGame.Price;
                existingGame.ReleaseDate = updateGame.ReleaseDate;

                await dbContext.SaveChangesAsync();

                return Results.NoContent();
            }
            catch (Exception ex)
            {
                return Results.BadRequest($"Error updating game: {ex.Message}");
            }
        }).RequireRateLimiting("write");

        // DELETE /games/{id} - Delete a game
        group.MapDelete("/{id}", async (int id, GameStoreContext dbContext) =>
        {
            try
            {
                var validationResult = ValidateId(id);
                if (validationResult != null) return validationResult;

                // Check if the game exists
                var game = await GetGameByIdAsync(id, dbContext);
                if (game == null) return Results.NotFound("The game does not exist");
                
                // Delete the game with the specified ID
                await dbContext.Games
                    .Where(game => game.Id == id)
                    .ExecuteDeleteAsync();

                return Results.NoContent();
            }
            catch (Exception ex)
            {
                return Results.BadRequest($"Error deleting game: {ex.Message}");
            }
        }).RequireRateLimiting("write");
    }

}
