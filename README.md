# 🎮 GameStore - Full Stack Game Management Application

A modern, full-stack game management system combining a RESTful API backend (ASP.NET Core) with a responsive React frontend. Complete CRUD operations, real-time updates, comprehensive testing, and professional documentation.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Detailed Setup](#detailed-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Development Workflow](#development-workflow)
- [Features](#features)
- [Contributing](#contributing)
- [Resources](#resources)

## 🎯 Project Overview

**GameStore** is a complete game management application demonstrating modern development practices with:

- ✅ **Full-Stack Architecture** - Separate frontend and backend
- ✅ **Type Safety** - TypeScript (frontend) and C# (backend)
- ✅ **Comprehensive Testing** - 76 frontend tests + backend test integration
- ✅ **Clean Code** - Well-documented with best practices
- ✅ **Responsive Design** - Works on all devices
- ✅ **Professional Documentation** - Comments, JSDoc, XML docs

### Application Capabilities

- Browse, view, create, edit, and delete games
- Manage game genres and categories
- Real-time UI updates with caching
- Form validation (client and server)
- Error handling and user feedback
- Automatic database initialization

## 🏗️ Architecture

### System Overview

The GameStore is built with a **separation of concerns** architecture:

| Layer | Technology | Purpose |
|-------|----------|---------|
| **Frontend** | React + TypeScript + Vite | User interface, client logic, state management |
| **Communication** | Axios HTTP Client | RESTful API calls between frontend and backend |
| **Backend** | ASP.NET Core + Entity Framework | API endpoints, business logic, data validation |
| **Database** | SQLite | Persistent data storage (games, genres) |

### Component Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interface (React)                    │
│  Pages: GameListPage, GameDetailPage, GameFormPage          │
│  Components: GameCard, Forms, Navigation                    │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│              State Management (React Query)                  │
│  Hooks: useGames, useGame, useCreateGame, etc.              │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│         HTTP Communication (Axios)                           │
│  GET/POST/PUT/DELETE /api/games                             │
│  GET /api/genres                                            │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│          ASP.NET Core API Endpoints                          │
│  Routes: /api/games, /api/genres                            │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│         Entity Framework Core (ORM)                          │
│  Handles database operations and migrations                 │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│              SQLite Database                                 │
│  Tables: Games, Genres                                      │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Interaction
    ↓
React Component
    ↓
React Query Hook
    ↓
Axios HTTP Client
    ↓
ASP.NET Core Endpoint
    ↓
Entity Framework
    ↓
SQLite Database
```

## 🛠️ Tech Stack

### Frontend (React Application)

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | React | 19.2.0 |
| **Language** | TypeScript | 5.9.3 |
| **Build Tool** | Vite | 7.3.1 |
| **State Management** | React Query | 5.90.21 |
| **HTTP Client** | Axios | 1.13.6 |
| **Routing** | React Router | 7.13.1 |
| **Forms** | React Hook Form | 7.71.2 |
| **Styling** | TailwindCSS | 4.2.1 |
| **Testing** | Vitest | 1.1.0 |
| **Testing Lib** | React Testing Library | 14.1.2 |
| **Mocking** | Mock Service Worker | 2.0.11 |

### Backend (ASP.NET Core API)

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | ASP.NET Core | .NET 10.0 |
| **Language** | C# | 12.0 |
| **Database** | SQLite | - |
| **ORM** | Entity Framework Core | 10.0.3 |
| **Architecture** | Minimal APIs | - |

## 📁 Project Structure

```
GameStore/                          # Root project directory
├── GameStore.slnx                  # Solution file for IDE
├── README.md                       # This file (root documentation)
│
├── GameStore.API/                  # Backend (ASP.NET Core)
│   ├── Models/                     # Domain entities
│   │   ├── Game.cs
│   │   └── Genre.cs
│   ├── Dtos/                       # Data Transfer Objects
│   │   ├── CreateGameDto.cs
│   │   ├── UpdateGameDto.cs
│   │   ├── GameDetailsDto.cs
│   │   ├── GameSummaryDto.cs
│   │   └── GenreDto.cs
│   ├── Endpoints/                  # API endpoint mappings
│   │   ├── GamesEndpoints.cs
│   │   └── GenresEndpoints.cs
│   ├── Data/                       # Database context
│   │   ├── GameStoreContext.cs
│   │   ├── DataExtensions.cs
│   │   └── Migrations/
│   ├── Properties/
│   │   └── launchSettings.json
│   ├── Program.cs                  # Entry point
│   ├── appsettings.json            # Configuration
│   ├── GameStore.API.csproj        # Project file
│   ├── README.md                   # API documentation
│   └── games.http                  # HTTP tests
│
├── GameStore.React/                # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── api/                    # API client functions
│   │   │   ├── gamesApi.ts
│   │   │   └── genresApi.ts
│   │   ├── components/             # Reusable components
│   │   │   └── GameCard/
│   │   ├── hooks/                  # Custom React hooks
│   │   │   ├── useGames.ts
│   │   │   ├── useGame.ts
│   │   │   ├── useGenres.ts
│   │   │   ├── useCreateGame.ts
│   │   │   ├── useUpdateGame.ts
│   │   │   └── useDeleteGame.ts
│   │   ├── pages/                  # Page components
│   │   │   ├── GameListPage.tsx
│   │   │   ├── GameDetailPage.tsx
│   │   │   └── GameFormPage.tsx
│   │   ├── router/
│   │   │   └── AppRouter.tsx
│   │   ├── types/                  # TypeScript interfaces
│   │   │   ├── Game.ts
│   │   │   └── Genre.ts
│   │   ├── main.tsx                # Entry point
│   │   ├── App.tsx                 # Root component
│   │   └── index.css               # Global styles
│   ├── tests/                      # Comprehensive test suite
│   │   ├── mocks/                  # Mock data and handlers
│   │   ├── api/                    # API tests
│   │   ├── hooks/                  # Hook tests
│   │   ├── components/             # Component tests
│   │   ├── pages/                  # Page tests
│   │   ├── utils/
│   │   │   └── test-utils.tsx
│   │   ├── setup.ts
│   │   └── README.md               # Testing guide
│   ├── vitest.config.ts            # Vitest configuration
│   ├── vite.config.ts              # Vite configuration
│   ├── tsconfig.json               # TypeScript config
│   ├── eslint.config.js            # Code quality
│   ├── package.json                # Dependencies
│   ├── README.md                   # Frontend documentation
│   └── index.html                  # HTML entry point
│
└── GameStore.API.Tests/            # Backend tests (future)
    ├── UnitTests/
    ├── IntegrationTests/
    └── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** and **npm 9+** (for frontend)
- **.NET 10.0 SDK** (for backend)
- **SQLite** (included with Entity Framework)

### 1-Minute Setup

```bash
# Terminal 1 - Start Backend (API)
cd GameStore.API
dotnet restore
dotnet ef database update
dotnet run
# API runs on http://localhost:5246

# Terminal 2 - Start Frontend (React)
cd GameStore.React
npm install --legacy-peer-deps
npm run dev
# Frontend runs on http://localhost:5173
```

Then open your browser to `http://localhost:5173` and you're ready to go! 🎮

## 📖 Detailed Setup

### Backend Setup (ASP.NET Core API)

```bash
# Navigate to backend
cd GameStore.API

# Restore NuGet packages
dotnet restore

# Apply database migrations (creates SQLite database)
dotnet ef database update

# Run the API
dotnet run

# The API will start on:
# - http://localhost:5246 (HTTP)
# - https://localhost:7188 (HTTPS)
```

**Configuration** (`appsettings.json`):
```json
{
  "ConnectionStrings": {
    "GameStore": "Data Source=GameStore.db"
  }
}
```

### Frontend Setup (React Application)

```bash
# Navigate to frontend
cd GameStore.React

# Install dependencies (legacy-peer-deps required for React 19)
npm install --legacy-peer-deps

# Start development server
npm run dev

# The frontend will start on:
# - http://localhost:5173
```

**Environment Setup** (optional `.env`):
```env
VITE_API_URL=http://localhost:5000
```

## ▶️ Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd GameStore.API
dotnet run
# Listens on http://localhost:5246
```

**Terminal 2 - Frontend:**
```bash
cd GameStore.React
npm run dev
# Listens on http://localhost:5173
# Hot reload enabled
```

### Production Build

**Backend:**
```bash
cd GameStore.API
dotnet publish -c Release
# Output in bin/Release/net10.0/publish
```

**Frontend:**
```bash
cd GameStore.React
npm run build
# Output in dist/
npm run preview  # Test production build locally
```

## 📡 API Documentation

### Base URL
- Development: `http://localhost:5246`

### Endpoints

**Games**
```
GET    /api/games              # List all games
GET    /api/games/:id          # Get specific game
POST   /api/games              # Create new game
PUT    /api/games/:id          # Update game
DELETE /api/games/:id          # Delete game
```

**Genres**
```
GET    /api/genres             # List all genres
```

### Example Requests

**Get All Games:**
```bash
curl http://localhost:5246/api/games
```

**Create Game:**
```bash
curl -X POST http://localhost:5246/api/games \
  -H "Content-Type: application/json" \
  -d '{
    "name": "The Legend of Zelda",
    "genreId": 1,
    "price": 59.99,
    "releaseDate": "2023-05-12"
  }'
```

**Update Game:**
```bash
curl -X PUT http://localhost:5246/api/games/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Title",
    "genreId": 2,
    "price": 49.99,
    "releaseDate": "2023-06-15"
  }'
```

For detailed API documentation, see [GameStore.API/README.md](GameStore.API/README.md).

## 🧪 Testing

### Frontend Tests (76 tests)

```bash
cd GameStore.React

# Run all tests
npm test

# Single run (CI mode)
npm test -- --run

# Interactive UI
npm test:ui

# Coverage report
npm test:coverage
```

**Test Coverage:**
- ✅ API functions (15 tests)
- ✅ Custom hooks (21 tests)
- ✅ Components (7 tests)
- ✅ Pages (32 tests)
- ✅ 100% mock coverage with MSW

See [GameStore.React/tests/README.md](GameStore.React/tests/README.md) for detailed testing guide.

### Backend Tests (Future)

```bash
cd GameStore.API.Tests
dotnet test
```

## 💻 Development Workflow

### Adding a New Feature

**Frontend:**
1. Create component/hook in `src/`
2. Write tests in `tests/`
3. Run tests: `npm test -- --run`
4. Test in browser: `npm run dev`

**Backend:**
1. Create model/endpoint in `GameStore.API/`
2. Add migration if schema changes: `dotnet ef migrations add MigrationName`
3. Update database: `dotnet ef database update`
4. Test with HTTP client or frontend

### Code Quality

**Frontend:**
```bash
cd GameStore.React
npm run lint          # Check code quality
npm test -- --run     # Run all tests
npm run build         # Build for production
```

**Backend:**
```bash
cd GameStore.API
dotnet build          # Compile
dotnet test           # Run tests (when added)
```

## ✨ Features Overview

### Frontend Features

- 🎮 **Browse Games** - View all games in responsive grid
- 📋 **Game Details** - See complete game information
- ➕ **Create Games** - Add new games with form validation
- ✏️ **Edit Games** - Modify existing game information
- 🗑️ **Delete Games** - Remove games with confirmation
- 🏷️ **Genre Management** - Filter by game categories
- 🔄 **Real-time Updates** - Automatic cache invalidation
- 📱 **Responsive Design** - Works on all screen sizes
- 🎨 **Dark Theme** - Modern dark interface
- ⚡ **Performance** - Optimized with React Query caching

### Backend Features

- ✅ **Complete CRUD** - Full create/read/update/delete
- 🛡️ **Error Handling** - Comprehensive error responses
- ✔️ **Input Validation** - Server-side validation
- 📊 **Database Seeding** - Auto-populate genres
- 📝 **Well Documented** - XML comments on all methods
- 🔗 **Minimal APIs** - Lightweight endpoint design
- 🗂️ **Entity Framework** - ORM with SQLite

## 📚 Additional Documentation

- **[Frontend README](GameStore.React/README.md)** - React, TypeScript, Vite details
- **[Backend README](GameStore.API/README.md)** - ASP.NET Core, Database details
- **[Database Schema](#database-schema)** - See below

### Database Schema

**Games Table**
```
Id          INT (Primary Key)
Name        VARCHAR(60) NOT NULL
GenreId     INT (Foreign Key) NOT NULL
Price       DECIMAL(10,2) NOT NULL
ReleaseDate DATE NOT NULL
```

**Genres Table**
```
Id          INT (Primary Key)
Name        VARCHAR(100) NOT NULL
```

## 🔧 Configuration & Deployment

### Environment Variables

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5246
```

**Backend** (`appsettings.json`):
```json
{
  "ConnectionStrings": {
    "GameStore": "Data Source=GameStore.db"
  }
}
```

### Deployment Options

**Frontend:**
- Vercel (recommended for React)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

**Backend:**
- Azure App Service
- AWS EC2 / ElasticBeanstalk
- Docker / Docker Compose
- Traditional IIS
- DigitalOcean / Heroku

## 🤝 Contributing

1. Create feature branch from `main`
2. Make changes in either backend or frontend
3. Write tests for new features
4. Run full test suite
5. Update documentation
6. Submit pull request

### Code Standards

- Use TypeScript (frontend) and C# (backend)
- Follow established naming conventions
- Write JSDoc/XML comments
- Keep files focused and modular
- Test all new features

## 📄 License

This is a learning/demo project. Free to use and modify. Ricardo Vega 2026

## 🔗 Resources

### Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [ASP.NET Core Docs](https://learn.microsoft.com/en-us/dotnet/core/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Testing Library Guide](https://testing-library.com/docs/)

### Tools Used

- **VS Code** - Frontend development
- **Visual Studio** - Backend development (optional)
- **Postman/Insomnia** - API testing
- **Git** - Version control
- **GitHub** - Repository hosting

## 🐛 Troubleshooting

### Backend Issues

**Port 5246 already in use:**
```bash
# Windows
netstat -ano | findstr :5246
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5246
kill -9 <PID>
```

**Database issues:**
```bash
# Remove and recreate database
rm GameStore.db
dotnet ef database update
```

### Frontend Issues

**Dependencies conflict:**
```bash
npm install --legacy-peer-deps
```

**Port 5173 already in use:**
```bash
npm run dev -- --port 5174
```

**Tests failing:**
```bash
rm -rf node_modules
npm install --legacy-peer-deps
npm test -- --run
```

## 📞 Support & Questions

1. Check the detailed README files in each project
2. Review the code comments and documentation
3. Check the testing guide for examples
4. Review error messages in browser/terminal

---

**Frontend:** React 19 + TypeScript + Vite (76 tests)
**Backend:** ASP.NET Core .NET 10 + Entity Framework Core + SQLite
