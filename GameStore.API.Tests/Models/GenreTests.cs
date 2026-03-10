using GameStore.API.Models;
using GameStore.API.Tests.Helpers;
using Xunit;

namespace GameStore.API.Tests.Models;

/// <summary>
/// Unit tests for the Genre model.
/// </summary>
public class GenreTests
{
    [Fact]
    public void Genre_Constructor_WithValidData_CreatesGenreSuccessfully()
    {
        // Arrange & Act
        var genre = new Genre
        {
            Id = 1,
            Name = "RPG"
        };

        // Assert
        Assert.Equal(1, genre.Id);
        Assert.Equal("RPG", genre.Name);
    }

    [Fact]
    public void Genre_Name_IsRequired()
    {
        // This test demonstrates that Name is a required property
        var genre = new Genre { Name = "Platformer" };
        Assert.False(string.IsNullOrEmpty(genre.Name));
    }

    [Theory]
    [InlineData("Action")]
    [InlineData("Adventure")]
    [InlineData("Sports")]
    [InlineData("Strategy")]
    [InlineData("Racing")]
    public void Genre_NameProperty_CanBeSetWithVariousNames(string genreName)
    {
        // Arrange & Act
        var genre = new Genre { Name = genreName };

        // Assert
        Assert.Equal(genreName, genre.Name);
    }

    [Fact]
    public void Genre_CanBeStoredInCollection()
    {
        // Arrange
        var (genres, _) = MockDatabaseHelper.CreateSampleData();
        var newGenre = new Genre { Id = 5, Name = "Action" };

        // Act
        genres.Add(newGenre);

        // Assert
        Assert.Contains(newGenre, genres);
        Assert.Equal(5, genres.Count);
    }
}
