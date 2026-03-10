namespace GameStore.API.Models;

/// <summary>
/// Represents a video game entity in the GameStore database.
/// Contains game details such as name, genre, price, and release date.
/// </summary>
public class Game
{
    /// <summary>
    /// Gets or sets the unique identifier for the game.
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// Gets or sets the name of the game. Required field.
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// Gets or sets the associated genre for the game.
    /// Navigation property for the Genre relationship.
    /// </summary>
    public Genre? Genre { get; set; }

    /// <summary>
    /// Gets or sets the foreign key reference to the Genre.
    /// </summary>
    public int GenreId { get; set; }

    /// <summary>
    /// Gets or sets the price of the game.
    /// </summary>
    public decimal Price { get; set; }

    /// <summary>
    /// Gets or sets the release date of the game.
    /// </summary>
    public DateOnly ReleaseDate { get; set; }
}
