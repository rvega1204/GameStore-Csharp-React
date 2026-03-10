namespace GameStore.API.Dtos;

/// <summary>
/// Data transfer object for returning summarized game information.
/// Used for listing games with genre name instead of ID.
/// </summary>
/// <param name="Id">The unique game identifier.</param>
/// <param name="Name">The game name.</param>
/// <param name="Genre">The genre name.</param>
/// <param name="Price">The game price.</param>
/// <param name="ReleaseDate">The game release date.</param>
public record GameSummaryDto(
    int Id,
    string Name,
    string Genre,
    decimal Price,
    DateOnly ReleaseDate
);

