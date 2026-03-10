using System.ComponentModel.DataAnnotations;

namespace GameStore.API.Dtos;

/// <summary>
/// Data transfer object for updating an existing game.
/// Includes validation attributes to ensure data integrity.
/// </summary>
/// <param name="Name">The game name (required, max 60 characters).</param>
/// <param name="GenreId">The genre ID (required, range 1-50).</param>
/// <param name="Price">The game price in USD (required, range $1-$100).</param>
/// <param name="ReleaseDate">The game release date (required).</param>
public record UpdateGameDto(
    [Required][StringLength(60)] string Name,
    [Range(1, 50)] int GenreId,
    [Required][Range(1, 100)] decimal Price,
    [Required] DateOnly ReleaseDate
);
