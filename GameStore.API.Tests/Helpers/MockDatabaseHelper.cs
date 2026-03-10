using GameStore.API.Data;
using GameStore.API.Models;
using Microsoft.EntityFrameworkCore;
using Moq;

namespace GameStore.API.Tests.Helpers;

/// <summary>
/// Helper class to create mock database contexts for testing.
/// Uses Moq to mock Entity Framework Core dependencies.
/// </summary>
public static class MockDatabaseHelper
{
    /// <summary>
    /// Creates a mock GameStoreContext with mocked Games and Genres DbSets.
    /// </summary>
    /// <param name="games">Optional list of games to populate the mock DbSet.</param>
    /// <param name="genres">Optional list of genres to populate the mock DbSet.</param>
    /// <returns>A mocked GameStoreContext instance.</returns>
    public static Mock<GameStoreContext> CreateMockDbContext(
        List<Game>? games = null, 
        List<Genre>? genres = null)
    {
        games ??= new List<Game>();
        genres ??= new List<Genre>();

        var mockGamesDbSet = CreateMockDbSet(games);
        var mockGenresDbSet = CreateMockDbSet(genres);

        var mockContext = new Mock<GameStoreContext>(
            new object[] { new DbContextOptions<GameStoreContext>() });

        mockContext.Setup(c => c.Games).Returns(mockGamesDbSet.Object);
        mockContext.Setup(c => c.Genres).Returns(mockGenresDbSet.Object);
        mockContext.Setup(c => c.SaveChangesAsync(It.IsAny<CancellationToken>()))
            .ReturnsAsync(1);

        return mockContext;
    }

    /// <summary>
    /// Creates a mock DbSet that wraps a real list and supports IQueryable and async operations.
    /// </summary>
    /// <typeparam name="T">The entity type.</typeparam>
    /// <param name="data">The list of entities to wrap.</param>
    /// <returns>A mocked DbSet instance.</returns>
    public static Mock<DbSet<T>> CreateMockDbSet<T>(List<T> data) 
        where T : class
    {
        var queryableData = data.AsQueryable();
        var mockDbSet = new Mock<DbSet<T>>();

        // Setup IQueryable interface - allows LINQ operations like Where, FirstOrDefault, etc.
        mockDbSet.As<IQueryable<T>>()
            .Setup(m => m.Provider)
            .Returns(queryableData.Provider);

        mockDbSet.As<IQueryable<T>>()
            .Setup(m => m.Expression)
            .Returns(queryableData.Expression);

        mockDbSet.As<IQueryable<T>>()
            .Setup(m => m.ElementType)
            .Returns(queryableData.ElementType);

        mockDbSet.As<IQueryable<T>>()
            .Setup(m => m.GetEnumerator())
            .Returns(queryableData.GetEnumerator());

        // Setup Add/Remove operations
        mockDbSet.Setup(d => d.Add(It.IsAny<T>()))
            .Callback<T>(e => data.Add(e));

        mockDbSet.Setup(d => d.Remove(It.IsAny<T>()))
            .Callback<T>(e => data.Remove(e));

        mockDbSet.Setup(d => d.RemoveRange(It.IsAny<IEnumerable<T>>()))
            .Callback<IEnumerable<T>>(es =>
            {
                foreach (var e in es)
                    data.Remove(e);
            });

        // Setup AsAsyncEnumerable for IAsyncEnumerable operations
        mockDbSet.As<IAsyncEnumerable<T>>()
            .Setup(m => m.GetAsyncEnumerator(It.IsAny<CancellationToken>()))
            .Returns(new AsyncEnumerator<T>(data.GetEnumerator()));

        return mockDbSet;
    }

    /// <summary>
    /// Creates sample test data: genres and games.
    /// </summary>
    /// <returns>A tuple containing lists of test genres and games.</returns>
    public static (List<Genre> Genres, List<Game> Games) CreateSampleData()
    {
        var genres = new List<Genre>
        {
            new Genre { Id = 1, Name = "RPG" },
            new Genre { Id = 2, Name = "Action" },
            new Genre { Id = 3, Name = "Adventure" },
            new Genre { Id = 4, Name = "Sports" }
        };

        var games = new List<Game>
        {
            new Game
            {
                Id = 1,
                Name = "The Witcher 3",
                GenreId = 1,
                Price = 59.99m,
                ReleaseDate = new DateOnly(2015, 5, 19),
                Genre = genres[0]
            },
            new Game
            {
                Id = 2,
                Name = "Elden Ring",
                GenreId = 1,
                Price = 59.99m,
                ReleaseDate = new DateOnly(2022, 2, 25),
                Genre = genres[0]
            },
            new Game
            {
                Id = 3,
                Name = "Cyberpunk 2077",
                GenreId = 2,
                Price = 49.99m,
                ReleaseDate = new DateOnly(2020, 12, 10),
                Genre = genres[1]
            }
        };

        return (genres, games);
    }
}

/// <summary>
/// Helper class to implement IAsyncEnumerator for mocking async LINQ operations.
/// </summary>
/// <typeparam name="T">The type of elements being enumerated.</typeparam>
internal class AsyncEnumerator<T> : IAsyncEnumerator<T>
{
    private readonly IEnumerator<T> _enumerator;

    public AsyncEnumerator(IEnumerator<T> enumerator)
    {
        _enumerator = enumerator;
    }

    public T Current => _enumerator.Current;

    public ValueTask DisposeAsync()
    {
        _enumerator.Dispose();
        return ValueTask.CompletedTask;
    }

    public ValueTask<bool> MoveNextAsync()
    {
        return new ValueTask<bool>(_enumerator.MoveNext());
    }
}
