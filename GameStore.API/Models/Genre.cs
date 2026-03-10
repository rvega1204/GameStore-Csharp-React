namespace GameStore.API.Models;

/// <summary>
/// Represents a game genre category in the GameStore database.
/// Examples include: Fighting, RPG, Platformer, Racing, Sports.
/// </summary>
public class Genre
{
    /// <summary>
    /// Gets or sets the unique identifier for the genre.
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// Gets or sets the name of the genre. Required field.
    /// </summary>
    public required string Name { get; set; }

}
