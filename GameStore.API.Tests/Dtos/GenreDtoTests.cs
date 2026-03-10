using GameStore.API.Dtos;
using Xunit;

namespace GameStore.API.Tests.Dtos;

/// <summary>
/// Unit tests for Genre-related DTOs.
/// </summary>
public class GenreDtoTests
{
    [Fact]
    public void GenreDto_WithValidData_CreatesSuccessfully()
    {
        // Arrange & Act
        var dto = new GenreDto(
            Id: 1,
            Name: "RPG"
        );

        // Assert
        Assert.Equal(1, dto.Id);
        Assert.Equal("RPG", dto.Name);
    }

    [Theory]
    [InlineData(1, "Action")]
    [InlineData(2, "Adventure")]
    [InlineData(3, "Sports")]
    public void GenreDto_WithVariousGenres_CreatesSuccessfully(int id, string name)
    {
        // Arrange & Act
        var dto = new GenreDto(Id: id, Name: name);

        // Assert
        Assert.Equal(id, dto.Id);
        Assert.Equal(name, dto.Name);
    }
}
