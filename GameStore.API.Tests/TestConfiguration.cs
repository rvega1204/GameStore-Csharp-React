using System.Diagnostics.CodeAnalysis;

namespace GameStore.API.Tests;

/// <summary>
/// Global test configuration and setup for xUnit tests.
/// This class is automatically discovered by xUnit and runs once per test assembly.
/// </summary>
[ExcludeFromCodeCoverage]
public static class TestConfiguration
{
    static TestConfiguration()
    {
        // Initialize any test-wide configuration here
        ConfigureTestEnvironment();
    }

    private static void ConfigureTestEnvironment()
    {
        // Set up test environment variables or global state if needed
        // Example: Environment.SetEnvironmentVariable("ASPNETCORE_ENVIRONMENT", "Testing");
    }
}

/// <summary>
/// Provides common constants and utilities for all tests.
/// </summary>
public static class TestConstants
{
    /// <summary>
    /// Standard test game names for use in tests.
    /// </summary>
    public static class Games
    {
        public const string TestGame1 = "The Witcher 3";
        public const string TestGame2 = "Elden Ring";
        public const string TestGame3 = "Cyberpunk 2077";
    }

    /// <summary>
    /// Standard test genre names for use in tests.
    /// </summary>
    public static class Genres
    {
        public const string Rpg = "RPG";
        public const string Action = "Action";
        public const string Adventure = "Adventure";
        public const string Sports = "Sports";
    }

    /// <summary>
    /// Standard test prices.
    /// </summary>
    public static class Prices
    {
        public const decimal StandardPrice = 59.99m;
        public const decimal DiscountedPrice = 29.99m;
        public const decimal MinimumPrice = 1.00m;
        public const decimal MaximumPrice = 100.00m;
    }

    /// <summary>
    /// Standard test dates.
    /// </summary>
    public static class Dates
    {
        public static readonly DateOnly RecentDate = new(2023, 5, 12);
        public static readonly DateOnly PastDate = new(2015, 5, 19);
        public static readonly DateOnly FutureDate = new(2025, 12, 31);
    }
}
