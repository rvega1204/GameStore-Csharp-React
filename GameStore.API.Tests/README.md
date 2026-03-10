# GameStore.API.Tests

Unit and integration test suite for the **GameStore.API** project.

## Structure

```
GameStore.API.Tests/
├── Models/
│   ├── GameTests.cs           # Tests for the Game class
│   └── GenreTests.cs          # Tests for the Genre class
├── Dtos/
│   ├── GameDtoTests.cs        # Tests for Game DTOs
│   └── GenreDtoTests.cs       # Tests for Genre DTOs
├── Integration/
│   └── DatabaseIntegrationTests.cs  # Database integration tests
├── Example/
│   └── ExampleTests.cs        # Test pattern examples and templates
├── Helpers/
│   ├── MockDatabaseHelper.cs  # Sample data generation and mocking utilities
│   └── TestDatabaseHelper.cs  # Test database configuration utilities
└── GameStore.API.Tests.csproj # Test project configuration
```

## Frameworks and Libraries

- **xUnit**: Testing framework
- **Moq**: Dependency mocking framework
- **Microsoft.EntityFrameworkCore**: ORM for integration tests
- **SQLite**: In-memory database for testing

## Running Tests

### From Visual Studio

1. Open **Test Explorer** (Test > Test Explorer)
2. Click **Run All Tests**

### From Terminal (PowerShell)

```powershell
# Run all tests
dotnet test

# Run tests from a specific class
dotnet test --filter "FullyQualifiedName~GameStore.API.Tests.Models.GameTests"

# Run tests with detailed output
dotnet test --verbosity normal

# Run tests and generate coverage report
dotnet test /p:CollectCoverage=true
```

### From Terminal (WSL/Linux)

```bash
# Run all tests
dotnet test

# Run tests with verbose output
dotnet test --verbosity normal
```

## Test Categories

### Unit Tests
- **Models**: Validation of domain entities (Game, Genre)
- **DTOs**: Validation of data transfer objects (CreateGameDto, UpdateGameDto, etc.)

### Integration Tests
- **Database**: Tests verifying database interactions
  - Create, Read, Update, Delete (CRUD) operations
  - Entity relationships (Game and Genre)
  - LINQ queries with filters and projections

### Example Tests
- **Patterns**: Demonstrates best practices and common testing patterns
- **Mocking**: Shows how to use Moq for service dependencies

## Adding New Tests

### Example: Unit Test

```csharp
[Fact]
public void MyFunction_WithValidInput_ReturnsExpectedResult()
{
    // Arrange
    var input = "test";
    
    // Act
    var result = MyFunction(input);
    
    // Assert
    Assert.Equal("expected", result);
}
```

### Example: Theory Test (Multiple Values)

```csharp
[Theory]
[InlineData(1, "RPG")]
[InlineData(2, "Action")]
public void GenreDto_WithVariousGenres(int id, string name)
{
    // Arrange, Act, Assert...
}
```

### Example: Integration Test

```csharp
[Fact]
public void MyIntegrationTest_WithInMemoryData_PerformsCrudOperation()
{
    // Arrange
    var (genres, games) = MockDatabaseHelper.CreateSampleData();
    var testGame = games.FirstOrDefault(g => g.Name.Contains("Witcher"));
    
    // Act
    games.Remove(testGame);
    
    // Assert
    Assert.DoesNotContain(testGame, games);
}
```

## Important Notes

- Integration tests use **in-memory collections** with the helper, making them fast and isolated
- The `MockDatabaseHelper.CreateSampleData()` method returns sample data ready for testing
- DTOs can be validated using `System.ComponentModel.DataAnnotations.Validator`
- For endpoint testing, consider using **HttpClient** with `WebApplicationFactory` in future tests
- Use Moq primarily for **external dependencies and services**, not for entity mocking

## Test Results

**Current Status**: ✅ All 46 tests passing

```
Total: 46 tests
Passed: 46
Failed: 0
Skipped: 0
Duration: ~1.6s
```

## Additional Resources

- [xUnit Documentation](https://xunit.net/)
- [Entity Framework Core Testing](https://docs.microsoft.com/en-us/ef/core/testing/)
- [Moq Documentation](https://github.com/moq/moq4/wiki/Quickstart)

## Author

Ricardo Vega 2026
