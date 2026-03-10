# GameStore API

A modern RESTful API built with ASP.NET Core for managing a video game store. This project demonstrates clean architecture, best practices, and proper error handling with minimal dependencies.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Database](#database)
- [Error Handling](#error-handling)
- [Development](#development)

## ✨ Features

- **Complete CRUD Operations** - Create, Read, Update, and Delete games
- **Genre Management** - Browse and manage game genres
- **Error Handling** - Comprehensive try-catch blocks with meaningful error messages
- **Input Validation** - ID validation and data annotations
- **Database Seeding** - Automatic genre initialization
- **Entity Framework Core** - Strong ORM integration with SQLite
- **Clean Code** - Well-documented with XML comments and inline explanations
- **Minimal APIs** - Lightweight endpoint mapping without controllers

## 🛠️ Tech Stack

- **Framework:** ASP.NET Core (.NET 10.0)
- **Database:** SQLite
- **ORM:** Entity Framework Core 10.0.3
- **Language:** C# with nullable reference types enabled
- **Architecture:** Minimal APIs (no controllers)

## 📁 Project Structure

```
GameStore.API/
├── Models/                          # Domain entities
│   ├── Game.cs                     # Game entity with properties
│   └── Genre.cs                    # Genre entity for categorization
├── Dtos/                            # Data Transfer Objects
│   ├── CreateGameDto.cs            # Input for creating games
│   ├── UpdateGameDto.cs            # Input for updating games
│   ├── GameDetailsDto.cs           # Full game details response
│   ├── GameSummaryDto.cs           # Summary game response
│   └── GenreDto.cs                 # Genre information
├── Endpoints/                       # API endpoint mappings
│   ├── GamesEndpoints.cs           # Game CRUD endpoints
│   └── GenresEndpoints.cs          # Genre retrieval endpoints
├── Data/                            # Database context and configuration
│   ├── GameStoreContext.cs         # Entity Framework DbContext
│   ├── DataExtensions.cs           # Database service extensions
│   └── Migrations/                 # EF Core migrations
├── Properties/
│   └── launchSettings.json         # Development server configuration
├── Program.cs                       # Application entry point
├── appsettings.json                # Configuration settings
├── GameStore.API.csproj            # Project file
└── games.http                      # HTTP test file (optional)
```

## 🚀 Getting Started

### Prerequisites

- .NET 10.0 SDK or later
- SQLite (included with Entity Framework Core)

### Installation

1. **Clone the repository**
   ```bash
   cd GameStore
   cd GameStore.API
   ```

2. **Restore dependencies**
   ```bash
   dotnet restore
   ```

3. **Apply database migrations**
   ```bash
   dotnet ef database update
   ```

4. **Run the application**
   ```bash
   dotnet run
   ```

The API will start on `http://localhost:5246`

### Development Mode

For development with HTTPS:
```bash
dotnet run --launch-profile https
```

The API will start on `https://localhost:7188` and `http://localhost:5246`

## 📡 API Endpoints

### Games Management

#### Get All Games
```
GET /games
```
Returns a list of all games with their genres.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "The Legend of Zelda",
    "genre": "RPG",
    "price": 59.99,
    "releaseDate": "2023-05-12"
  }
]
```

#### Get Game by ID
```
GET /games/{id}
```
Retrieves a specific game by its ID.

**Parameters:**
- `id` (int, required) - Game ID (must be positive)

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "The Legend of Zelda",
  "genreId": 2,
  "price": 59.99,
  "releaseDate": "2023-05-12"
}
```

**Error Responses:**
- `400 Bad Request` - Invalid or non-positive ID
- `404 Not Found` - Game does not exist
- `500 Internal Server Error` - Server error with message

#### Create Game
```
POST /games
```
Creates a new game in the database.

**Request Body:**
```json
{
  "name": "The Legend of Zelda",
  "genreId": 2,
  "price": 59.99,
  "releaseDate": "2023-05-12"
}
```

**Validation Rules:**
- `name` - Required, max 60 characters
- `genreId` - Required, range 1-50
- `price` - Required, range $1-$100
- `releaseDate` - Required date

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "The Legend of Zelda",
  "genreId": 2,
  "price": 59.99,
  "releaseDate": "2023-05-12"
}
```

**Error Responses:**
- `400 Bad Request` - Invalid data or database error
- `500 Internal Server Error` - Server error

#### Update Game
```
PUT /games/{id}
```
Updates an existing game.

**Parameters:**
- `id` (int, required) - Game ID (must be positive)

**Request Body:** (same as Create)
```json
{
  "name": "Updated Game Name",
  "genreId": 3,
  "price": 49.99,
  "releaseDate": "2023-06-15"
}
```

**Response (204 No Content)**

**Error Responses:**
- `400 Bad Request` - Invalid ID or data
- `404 Not Found` - Game does not exist
- `500 Internal Server Error` - Server error

#### Delete Game
```
DELETE /games/{id}
```
Deletes a game from the database.

**Parameters:**
- `id` (int, required) - Game ID (must be positive)

**Response (204 No Content)**

**Error Responses:**
- `400 Bad Request` - Invalid or non-positive ID
- `404 Not Found` - Game does not exist
- `500 Internal Server Error` - Server error

### Genres Management

#### Get All Genres
```
GET /genres
```
Retrieves all available game genres.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Fighting"
  },
  {
    "id": 2,
    "name": "RPG"
  },
  {
    "id": 3,
    "name": "Platformer"
  },
  {
    "id": 4,
    "name": "Racing"
  },
  {
    "id": 5,
    "name": "Sports"
  }
]
```

## 💾 Database

### Connection String

The database uses SQLite by default. Configuration is in `appsettings.json`:

```json
"ConnectionStrings": {
  "GameStore": "Data Source=GameStore.db"
}
```

This creates a `GameStore.db` file in the project root.

### Database Seeding

The database is automatically seeded with default genres on first run:
- Fighting
- RPG
- Platformer
- Racing
- Sports

### Migrations

Create a new migration:
```bash
dotnet ef migrations add MigrationName
```

Update the database:
```bash
dotnet ef database update
```

## 🛡️ Error Handling

All endpoints include comprehensive error handling with:

- **Validation Layer** - Input validation via DTOs with data annotations
- **ID Validation** - Ensures IDs are positive numbers via `ValidateId()` helper
- **Existence Checks** - Verifies resources exist via `GetGameByIdAsync()` helper
- **Try-Catch Blocks** - Catches exceptions and returns meaningful error messages
- **Structured Responses** - Error messages in consistent JSON format

### Error Response Format

```json
{
  "message": "Error creating game: ...",
  "error": "Detailed exception message"
}
```

## 🔧 Helper Functions

### ValidateId(int id)
Validates that an ID is a positive number.
- Returns `BadRequest` if invalid
- Returns `null` if valid
- Used in GET /{id}, PUT /{id}, DELETE /{id}

### GetGameByIdAsync(int id, GameStoreContext dbContext)
Retrieves a game from the database by ID.
- Returns the `Game` object if found
- Returns `null` if not found
- Used in GET /{id}, PUT /{id}, DELETE /{id}

## 📝 Models

### Game
```csharp
public class Game
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public Genre? Genre { get; set; }
    public int GenreId { get; set; }
    public decimal Price { get; set; }
    public DateOnly ReleaseDate { get; set; }
}
```

### Genre
```csharp
public class Genre
{
    public int Id { get; set; }
    public required string Name { get; set; }
}
```

## 📦 DTOs

**CreateGameDto** - Input for creating new games
**UpdateGameDto** - Input for updating games (includes all properties)
**GameDetailsDto** - Full game information with genreId
**GameSummaryDto** - Summary information with genre name
**GenreDto** - Genre information

## 🧪 Testing

You can test the API using:

- **Postman** - Import the endpoints manually
- **cURL** - Command line requests
- **VS Code REST Client** - Use the `games.http` file if present

Example cURL request:
```bash
curl -X GET http://localhost:5246/games \
  -H "Content-Type: application/json"
```

## 📚 Configuration Files

### appsettings.json
- Database connection string
- Logging configuration
- Allowed hosts

### launchSettings.json
- HTTP profile on port 5246
- HTTPS profile on port 7188
- Environment variables

### GameStore.API.csproj
- Target framework: .NET 10.0
- Dependencies:
  - Microsoft.EntityFrameworkCore.Design (10.0.3)
  - Microsoft.EntityFrameworkCore.Sqlite (10.0.3)

## 📖 Code Documentation

All classes and methods include XML documentation comments for:
- Class summaries
- Method descriptions
- Parameter documentation
- Return value information

Use IntelliSense in Visual Studio or VS Code to view documentation.

## 🎯 Best Practices Implemented

✅ Exception handling with try-catch blocks
✅ Input validation at multiple levels
✅ Helper methods for code reusability
✅ Clean separation of concerns
✅ XML documentation comments
✅ Data Transfer Objects for API contracts
✅ Entity Framework Core for data access
✅ Minimal APIs for lightweight routing
✅ Configuration from appsettings
✅ Async/await for database operations

## 📄 License

This project is part of a C# course learning initiative.

## 👨‍💻 Created

March 2026 Ricardo Vega

---
