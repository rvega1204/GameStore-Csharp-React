using GameStore.API.Models;
using GameStore.API.Tests.Helpers;
using Moq;
using Xunit;

namespace GameStore.API.Tests.Example;

/// <summary>
/// Example test class demonstrating common testing patterns.
/// This serves as a template for writing additional tests.
/// </summary>
public class ExampleTests
{
    [Fact]
    public void Example_SimpleTest_PassesWithCorrectAssertion()
    {
        // Arrange
        var expectedValue = 42;
        
        // Act
        var actualValue = 42;
        
        // Assert
        Assert.Equal(expectedValue, actualValue);
    }

    [Theory]
    [InlineData("Elden Ring", 59.99)]
    [InlineData("Dark Souls III", 49.99)]
    [InlineData("Cyberpunk 2077", 39.99)]
    public void Example_TheoryTest_WithMultipleDataSets(string gameName, decimal price)
    {
        // Arrange & Act
        var game = new Game
        {
            Id = 1,
            Name = gameName,
            GenreId = 1,
            Price = (decimal)price,
            ReleaseDate = new DateOnly(2023, 1, 1)
        };

        // Assert
        Assert.Equal(gameName, game.Name);
        Assert.Equal((decimal)price, game.Price);
    }

    [Fact]
    public void Example_TestWithCollectionAssertion_VerifiesContent()
    {
        // Arrange
        var games = new List<Game>
        {
            new Game { Id = 1, Name = "Game1", GenreId = 1 },
            new Game { Id = 2, Name = "Game2", GenreId = 2 }
        };

        // Act & Assert
        Assert.Collection(games,
            item => Assert.Equal("Game1", item.Name),
            item => Assert.Equal("Game2", item.Name)
        );
    }

    [Fact]
    public void Example_TestWithMultipleAssertions()
    {
        // Arrange
        var game = new Game
        {
            Id = 1,
            Name = "Test Game",
            GenreId = 1,
            Genre = new Genre { Id = 1, Name = "RPG" },
            Price = 59.99m,
            ReleaseDate = new DateOnly(2023, 1, 1)
        };

        // Act & Assert
        Assert.NotNull(game);
        Assert.Equal(1, game.Id);
        Assert.Equal("Test Game", game.Name);
        Assert.Equal(59.99m, game.Price);
        Assert.Equal("RPG", game.Genre!.Name);
    }

    [Fact]
    public void Example_TestWithCondition_ChecksComplexCondition()
    {
        // Arrange
        var game = new Game 
        { 
            Name = "Expensive Game", 
            GenreId = 1, 
            Price = 89.99m 
        };

        // Act & Assert
        Assert.True(game.Price > 50, "Game price should be greater than 50");
        Assert.False(string.IsNullOrEmpty(game.Name), "Game name should not be empty");
    }

    [Fact]
    public void Example_WorkingWithCollections()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act - Add a new game
        var newGame = new Game
        {
            Id = 4,
            Name = "New Game",
            GenreId = 1,
            Price = 49.99m,
            ReleaseDate = new DateOnly(2024, 1, 1)
        };
        games.Add(newGame);

        // Assert
        Assert.Contains(newGame, games);
        Assert.Equal(4, games.Count);
    }

    [Fact]
    public void Example_QueryingCollections_WithLinq()
    {
        // Arrange
        var (_, games) = MockDatabaseHelper.CreateSampleData();

        // Act
        var expensiveGames = games.Where(g => g.Price > 50).ToList();
        var firstGame = games.FirstOrDefault(g => g.Name.Contains("Witcher"));

        // Assert
        Assert.NotEmpty(expensiveGames);
        Assert.NotNull(firstGame);
        Assert.Equal("The Witcher 3", firstGame.Name);
    }

    [Fact]
    public void Example_MoqingServicesOrDependencies()
    {
        // Arrange - Mock a simple service
        var mockService = new Mock<IGameService>();
        mockService.Setup(s => s.GetGameName()).Returns("Test Game");

        // Act
        var result = mockService.Object.GetGameName();

        // Assert
        Assert.Equal("Test Game", result);
        mockService.Verify(s => s.GetGameName(), Times.Once);
    }
}

/// <summary>
/// Example service interface for mocking demonstration.
/// </summary>
public interface IGameService
{
    string GetGameName();
}
