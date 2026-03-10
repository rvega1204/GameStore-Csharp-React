namespace GameStore.API.Dtos;

/// <summary>
/// Data transfer object for returning detailed game information.
/// Includes all game properties including the genre ID for updates.
/// </summary>
/// <param name="Id">The unique game identifier.</param>
/// <param name="Name">The game name.</param>
/// <param name="GenreId">The associated genre ID.</param>
/// <param name="Price">The game price.</param>
/// <param name="ReleaseDate">The game release date.</param>
public record GameDetailsDto(
    int Id,
    string Name,
    int GenreId,
    decimal Price,
    DateOnly ReleaseDate
);

