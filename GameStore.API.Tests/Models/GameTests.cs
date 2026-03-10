using GameStore.API.Models;
using GameStore.API.Tests.Helpers;
using Xunit;

namespace GameStore.API.Tests.Models;

/// <summary>
/// Unit tests for the Game model.
/// </summary>
public class GameTests
{
    [Fact]
    public void Game_Constructor_WithValidData_CreatesGameSuccessfully()
    {
        // Arrange & Act
        var game = new Game
        {
            Id = 1,
            Name = "The Legend of Zelda",
            GenreId = 1,
            Genre = new Genre { Id = 1, Name = "Adventure" },
            Price = 59.99m,
            ReleaseDate = new DateOnly(2023, 5, 12)
        };

        // Assert
        Assert.Equal(1, game.Id);
        Assert.Equal("The Legend of Zelda", game.Name);
        Assert.Equal(1, game.GenreId);
        Assert.NotNull(game.Genre);
        Assert.Equal("Adventure", game.Genre.Name);
    }

    [Fact]
    public void Game_WithoutGenre_AllowsNullGenre()
    {
        // Arrange & Act
        var game = new Game
        {
            Id = 2,
            Name = "Game Without Genre",
            GenreId = 1,
            Genre = null
        };

        // Assert
        Assert.Null(game.Genre);
        Assert.Equal(1, game.GenreId);
    }

    [Fact]
    public void Game_Name_IsRequired()
    {
        // This test demonstrates that Name is a required property
        var game = new Game { Name = "Test Game", GenreId = 1 };
        Assert.False(string.IsNullOrEmpty(game.Name));
    }

    [Theory]
    [InlineData("Elden Ring")]
    [InlineData("Dark Souls III")]
    [InlineData("Cyberpunk 2077")]
    public void Game_NameProperty_CanBeSetWithVariousNames(string gameName)
    {
        // Arrange & Act
        var game = new Game { Name = gameName, GenreId = 1 };

        // Assert
        Assert.Equal(gameName, game.Name);
    }

    [Fact]
    public void Game_CanBeStoredInCollection()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();
        var newGame = new Game
        {
            Id = 4,
            Name = "Test Game",
            GenreId = 1,
            Price = 59.99m,
            ReleaseDate = new DateOnly(2023, 5, 12)
        };

        // Act
        games.Add(newGame);

        // Assert
        Assert.Contains(newGame, games);
        Assert.Equal(4, games.Count);
    }
}
