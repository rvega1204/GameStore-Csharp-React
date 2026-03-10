using GameStore.API.Dtos;
using Xunit;

namespace GameStore.API.Tests.Dtos;

/// <summary>
/// Unit tests for Data Transfer Objects (DTOs).
/// Tests DTO instantiation and basic properties.
/// </summary>
public class GameDtoTests
{
    private static readonly DateOnly ValidReleaseDate = new(2023, 5, 12);

    [Fact]
    public void CreateGameDto_WithValidData_CreatesSuccessfully()
    {
        // Arrange & Act
        var dto = new CreateGameDto(
            Name: "The Witcher 3",
            GenreId: 1,
            Price: 59.99m,
            ReleaseDate: ValidReleaseDate
        );

        // Assert
        Assert.Equal("The Witcher 3", dto.Name);
        Assert.Equal(1, dto.GenreId);
        Assert.Equal(59.99m, dto.Price);
        Assert.Equal(ValidReleaseDate, dto.ReleaseDate);
    }

    [Fact]
    public void GameDetailsDto_WithValidData_CreatesSuccessfully()
    {
        // Arrange & Act
        var dto = new GameDetailsDto(
            Id: 1,
            Name: "Elden Ring",
            GenreId: 2,
            Price: 59.99m,
            ReleaseDate: ValidReleaseDate
        );

        // Assert
        Assert.Equal(1, dto.Id);
        Assert.Equal("Elden Ring", dto.Name);
        Assert.Equal(2, dto.GenreId);
        Assert.Equal(59.99m, dto.Price);
    }

    [Fact]
    public void UpdateGameDto_WithValidData_CreatesSuccessfully()
    {
        // Arrange & Act
        var dto = new UpdateGameDto(
            Name: "Cyberpunk 2077",
            GenreId: 3,
            Price: 49.99m,
            ReleaseDate: ValidReleaseDate
        );

        // Assert
        Assert.Equal("Cyberpunk 2077", dto.Name);
        Assert.Equal(3, dto.GenreId);
        Assert.Equal(49.99m, dto.Price);
    }

    [Theory]
    [InlineData("The Witcher 3")]
    [InlineData("Elden Ring")]
    [InlineData("Cyberpunk 2077")]
    public void CreateGameDto_WithVariousNames_CreatesSuccessfully(string gameName)
    {
        // Arrange & Act
        var dto = new CreateGameDto(
            Name: gameName,
            GenreId: 1,
            Price: 59.99m,
            ReleaseDate: ValidReleaseDate
        );

        // Assert
        Assert.Equal(gameName, dto.Name);
    }
}
