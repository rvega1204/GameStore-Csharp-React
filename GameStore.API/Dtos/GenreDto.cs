namespace GameStore.API.Dtos;

/// <summary>
/// Data transfer object for returning genre information.
/// </summary>
/// <param name="Id">The unique genre identifier.</param>
/// <param name="Name">The genre name.</param>
public record GenreDto(int Id, string Name);
