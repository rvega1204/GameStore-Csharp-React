using GameStore.API.Data;
using GameStore.API.Dtos;
using Microsoft.EntityFrameworkCore;

namespace GameStore.API.Endpoints;

/// <summary>
/// Contains all API endpoints related to game genres.
/// Provides read-only operations for retrieving available genres.
/// </summary>
public static class GenresEndpoints
{
    /// <summary>
    /// Maps all genre-related endpoints to the application.
    /// Currently provides only a GET endpoint to retrieve all genres.
    /// </summary>
    /// <param name="app">The WebApplication instance.</param>
    public static void MapGenresEndpoints(this WebApplication app)
    {
        // Create a route group for all /genres endpoints
        var group = app.MapGroup("/genres");

        // GET /genres - Retrieve all available genres
        group.MapGet("/", async (GameStoreContext dbContext) =>
            await dbContext.Genres.Select(genre => new GenreDto(genre.Id, genre.Name))
                .AsNoTracking()
                .ToListAsync()
        );
    }

}
