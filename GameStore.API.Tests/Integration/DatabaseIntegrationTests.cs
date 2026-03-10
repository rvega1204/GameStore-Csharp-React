using GameStore.API.Models;
using GameStore.API.Tests.Helpers;
using Xunit;

namespace GameStore.API.Tests.Integration;

/// <summary>
/// Integration tests for database operations using mocked data.
/// Tests CRUD operations on in-memory collections.
/// </summary>
public class DatabaseIntegrationTests
{
    [Fact]
    public void GetAllGames_WithData_ReturnsAllGames()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var result = games.ToList();

        // Assert
        Assert.NotEmpty(result);
        Assert.Equal(3, result.Count);
    }

    [Fact]
    public void GetGameById_WithValidId_ReturnsCorrectGame()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var game = games.FirstOrDefault(g => g.Id == 1);

        // Assert
        Assert.NotNull(game);
        Assert.Equal("The Witcher 3", game.Name);
        Assert.Equal(59.99m, game.Price);
    }

    [Fact]
    public void GetGameById_WithInvalidId_ReturnsNull()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var game = games.FirstOrDefault(g => g.Id == 999);

        // Assert
        Assert.Null(game);
    }

    [Fact]
    public void CreateGame_WithValidData_IsAddedToDictionary()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();
        var newGame = new Game
        {
            Id = 4,
            Name = "Starfield",
            GenreId = 1,
            Price = 69.99m,
            ReleaseDate = new DateOnly(2023, 9, 6)
        };

        // Act
        games.Add(newGame);

        // Assert
        Assert.Contains(newGame, games);
        Assert.Equal(4, games.Count);
    }

    [Fact]
    public void UpdateGame_WithValidData_UpdatesCollectionData()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();
        var gameToUpdate = games.First();
        var originalPrice = gameToUpdate.Price;

        // Act
        gameToUpdate.Price = 39.99m;

        // Assert
        Assert.NotEqual(originalPrice, gameToUpdate.Price);
        Assert.Equal(39.99m, gameToUpdate.Price);
        var updatedGame = games.First(g => g.Id == gameToUpdate.Id);
        Assert.Equal(39.99m, updatedGame.Price);
    }

    [Fact]
    public void DeleteGame_WithValidId_RemovesFromCollection()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();
        var gameToDelete = games.First();
        var initialCount = games.Count;

        // Act
        games.Remove(gameToDelete);

        // Assert
        Assert.Equal(initialCount - 1, games.Count);
        Assert.DoesNotContain(gameToDelete, games);
    }

    [Fact]
    public void GetGameWithGenre_ReturnsGameWithAssociatedGenre()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var game = games.First(g => g.Id == 1);

        // Assert
        Assert.NotNull(game);
        Assert.NotNull(game.Genre);
        Assert.Equal("RPG", game.Genre.Name);
    }

    [Fact]
    public void GetAllGenres_WithData_ReturnsAllGenres()
    {
        // Arrange
        var (genres, _) = MockDatabaseHelper.CreateSampleData();

        // Act
        var result = genres.ToList();

        // Assert
        Assert.NotEmpty(result);
        Assert.Equal(4, result.Count);
    }

    [Fact]
    public void CreateGenre_WithValidData_IsAddedToCollection()
    {
        // Arrange
        var (genres, _) = MockDatabaseHelper.CreateSampleData();
        var newGenre = new Genre { Id = 5, Name = "Strategy" };

        // Act
        genres.Add(newGenre);

        // Assert
        Assert.Contains(newGenre, genres);
        Assert.Equal(5, genres.Count);
    }

    [Fact]
    public void FilterGamesByGenre_ReturnsOnlyGamesFromThatGenre()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var rpgGames = games.Where(g => g.GenreId == 1).ToList();

        // Assert
        Assert.NotEmpty(rpgGames);
        Assert.All(rpgGames, g => Assert.Equal(1, g.GenreId));
    }

    [Fact]
    public void OrderGamesByPrice_ReturnsCorrectOrder()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var sortedGames = games.OrderByDescending(g => g.Price).ToList();

        // Assert
        Assert.NotEmpty(sortedGames);
        Assert.True(sortedGames[0].Price >= sortedGames[1].Price);
    }
}
