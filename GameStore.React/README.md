# 🎮 GameStore React Frontend

Modern, responsive React frontend for the GameStore application - a full-featured game management system with CRUD operations, built with React 19, TypeScript, Vite, and TailwindCSS.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Architecture](#architecture)
- [API Integration](#api-integration)
- [Testing](#testing)
- [Documentation](#documentation)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

GameStore is a full-stack game management application. This is the React frontend that provides a user-friendly interface for browsing, viewing, creating, updating, and deleting games from the GameStore database.

### Key Capabilities

- **Browse Games** - View all available games in an interactive grid
- **Game Details** - See comprehensive information for each game
- **Create Games** - Add new games with validation
- **Edit Games** - Update existing game information
- **Delete Games** - Remove games with confirmation
- **Genre Management** - Filter and categorize games by genre
- **Real-time Updates** - Automatic cache invalidation with React Query
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## ✨ Features

### User Interface
- **Dark Theme** - Modern dark gray design with indigo accents
- **Responsive Grid Layout** - Adapts from 1 to 4 columns based on screen size
- **Smooth Animations** - Loading states, transitions, and hover effects
- **Form Validation** - Client-side validation with error messages
- **Confirmation Dialogs** - Prevent accidental deletions

### Performance
- **Server-Side State Management** - React Query for efficient caching
- **Optimistic Updates** - Instant UI feedback for mutations
- **Code Splitting** - Lazy loaded routes for better performance
- **Image Optimization** - Automatic asset optimization

### Developer Experience
- **TypeScript** - Full type safety across the application
- **Hot Module Replacement (HMR)** - Instant updates during development
- **ESLint** - Code quality checks
- **Comprehensive Tests** - 76 unit tests with 100% mock coverage
- **Detailed Documentation** - Comments and JSDoc on all code

## 🛠️ Tech Stack

### Core Framework
- **React 19.2.0** - Modern UI library with latest features
- **TypeScript 5.9.3** - Type-safe JavaScript
- **Vite 7.3.1** - Next-generation build tool

### State Management & API
- **@tanstack/react-query 5.90.21** - Server state management and caching
- **Axios 1.13.6** - HTTP client for API requests

### UI & Styling
- **TailwindCSS 4.2.1** - Utility-first CSS framework
- **@tailwindcss/vite 4.2.1** - Vite integration for TailwindCSS

### Routing
- **React Router DOM 7.13.1** - Client-side routing and navigation

### Forms
- **React Hook Form 7.71.2** - Efficient form state management

### Testing
- **Vitest 1.1.0** - Fast unit test framework
- **@testing-library/react 14.1.2** - Component testing utilities
- **@testing-library/jest-dom 6.1.5** - DOM matchers
- **@testing-library/user-event 14.5.1** - User interaction simulation
- **Mock Service Worker 2.0.11** - API request mocking
- **jsdom 23.0.1** - DOM implementation for Node.js

### Development Tools
- **@vitejs/plugin-react 5.1.1** - React integration for Vite
- **ESLint 9.39.1** - Code quality checks
- **@types/react 19.2.7** - React TypeScript definitions

## 📁 Project Structure

```
src/
├── api/                          # API client functions
│   ├── gamesApi.ts              # Game CRUD operations
│   └── genresApi.ts             # Genre operations
├── components/                   # Reusable components
│   └── GameCard/
│       └── GameCard.tsx         # Game card component
├── hooks/                        # Custom React hooks
│   ├── useGames.ts              # Fetch all games
│   ├── useGame.ts               # Fetch single game
│   ├── useGenres.ts             # Fetch all genres
│   ├── useCreateGame.ts         # Create game mutation
│   ├── useUpdateGame.ts         # Update game mutation
│   └── useDeleteGame.ts         # Delete game mutation
├── pages/                        # Page components
│   ├── GameListPage.tsx         # Games list view
│   ├── GameDetailPage.tsx       # Game details view
│   └── GameFormPage.tsx         # Create/Edit form
├── router/
│   └── AppRouter.tsx            # Route definitions
├── types/                        # TypeScript type definitions
│   ├── Game.ts                  # Game types and interfaces
│   └── Genre.ts                 # Genre types and interfaces
├── App.tsx                       # Root component (legacy - not used)
├── App.css                       # Global styles
├── index.css                     # Base styles
└── main.tsx                      # Application entry point

tests/                            # Test suite
├── mocks/                        # Mock data and handlers
│   ├── mockData.ts              # Mock games and genres
│   ├── handlers.ts              # MSW request handlers
│   └── server.ts                # MSW server setup
├── api/                          # API function tests
│   ├── gamesApi.test.ts
│   └── genresApi.test.ts
├── hooks/                        # Custom hook tests
│   ├── useGames.test.ts
│   ├── useGame.test.ts
│   ├── useGenres.test.ts
│   ├── useCreateGame.test.ts
│   ├── useUpdateGame.test.ts
│   └── useDeleteGame.test.ts
├── components/                   # Component tests
│   └── GameCard.test.tsx
├── pages/                        # Page component tests
│   ├── GameListPage.test.tsx
│   ├── GameDetailPage.test.tsx
│   └── GameFormPage.test.tsx
├── utils/                        # Test utilities
│   └── test-utils.tsx           # Custom render with providers
├── setup.ts                      # Test configuration
└── README.md                     # Testing guide

Configuration Files
├── vitest.config.ts             # Vitest configuration
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tsconfig.app.json            # App-specific TypeScript config
├── tsconfig.node.json           # Node-specific TypeScript config
├── eslint.config.js             # ESLint configuration
├── package.json                 # Dependencies and scripts
└── index.html                   # HTML entry point
```

## 🚀 Installation

### Prerequisites

- **Node.js 18+** - JavaScript runtime
- **npm 9+** - Node package manager
- **GameStore API** - Running on `http://localhost:5000` (or configured URL)

### Clone and Setup

```bash
# Navigate to the React project
cd GameStore.React

# Install dependencies (use --legacy-peer-deps for React 19 compatibility)
npm install --legacy-peer-deps

# Create .env file if needed (optional)
# API_URL=http://localhost:5000
```

## 📖 Available Scripts

### Development

```bash
# Start development server with hot reload
npm run dev
# Open http://localhost:5173 in your browser
```

### Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Testing

```bash
# Run all tests in watch mode
npm test

# Run tests once
npm test -- --run

# View test results in UI
npm test:ui

# Generate coverage report
npm test:coverage
```

### Code Quality

```bash
# Lint code for issues
npm run lint
```

## 🏗️ Architecture

### Component Hierarchy

```
AppRouter
└── BrowserRouter
    ├── GameListPage
    │   ├── Header (+ Add Game button)
    │   └── GameCard[] (Grid)
    │       └── onClick -> GameDetailPage
    ├── GameDetailPage
    │   ├── Game Info Display
    │   ├── Edit Button -> GameFormPage
    │   └── Delete Button (with confirmation)
    └── GameFormPage
        ├── Form Fields (name, genre, price, date)
        ├── Genre Select (dynamic from API)
        ├── Submit Button
        └── Validation Messages
```

### Data Flow

```
API (Backend)
    ↓
Axios HTTP Client (gamesApi, genresApi)
    ↓
React Query Hooks (useGames, useGame, useCreateGame, etc.)
    ↓
Custom Hooks (useGames, useGame, useDeleteGame, etc.)
    ↓
Components (GameCard, GameListPage, GameDetailPage, GameFormPage)
    ↓
UI (Dark theme with TailwindCSS)
```

### State Management Strategy

**Server State** (React Query)
- Games list
- Single game details
- Genres list
- Mutation operations (create, update, delete)

**Local State** (React hooks)
- Form inputs
- UI state (loading, errors)
- Navigation state

**Cache Strategy**
- Games list: 1 minute stale time, 5 minute gc time
- Single games: Auto-invalidated on mutations
- Genres: 1 minute stale time

## 🔌 API Integration

### API Base URL

```typescript
// src/api/gamesApi.ts
const httpClient = axios.create({ baseURL: '/api' });
```

Communicates with the GameStore API backend on:
- **Development**: `http://localhost:5000/api`
- **Production**: Configured per deployment

### API Endpoints

#### Games

```
GET    /api/games              # List all games
GET    /api/games/:id          # Get game details
POST   /api/games              # Create new game
PUT    /api/games/:id          # Update game
DELETE /api/games/:id          # Delete game
```

#### Genres

```
GET    /api/genres             # List all genres
```

### Error Handling

- HTTP errors (4xx, 5xx) are caught and displayed
- User receives friendly error messages
- Network errors are handled gracefully

## 🧪 Testing

### Test Coverage

**76 Tests** across 12 test files

- ✅ API Functions: 15 tests
- ✅ Custom Hooks: 21 tests
- ✅ Components: 7 tests
- ✅ Pages: 32 tests

### Testing Stack

- **Vitest** - Fast unit testing
- **React Testing Library** - Component and integration tests
- **Mock Service Worker (MSW)** - API request mocking
- **@testing-library/user-event** - User interaction simulation

### Running Tests

```bash
# Watch mode
npm test

# Single run
npm test -- --run

# With UI
npm test:ui

# Coverage report
npm test:coverage
```

### Test Examples

See [tests/README.md](tests/README.md) for:
- Detailed testing guide
- Mock data structure
- Test utilities and helpers
- Best practices and patterns
- Debugging techniques

## 📚 Documentation

### Code Documentation

All files include comprehensive JSDoc comments:

- **Types** - Interface and type definitions documented
- **Hooks** - Parameters, return values, and examples
- **Components** - Props, behavior, and usage
- **API Functions** - Request/response documentation
- **Utilities** - Helper function documentation

### Generated Documentation

Comments follow TypeScript/JSDoc standards for IDE autocompletion:

```typescript
/**
 * Custom hook for fetching all games.
 * @returns Query object with games array and loading state
 * @example
 * const { data: games, isLoading } = useGames();
 */
```

## 🎨 Styling Guide

### Color Palette

- **Background**: Gray-900 (dark)
- **Surface**: Gray-800 (cards)
- **Primary**: Indigo-600 (buttons, accents)
- **Success**: Green-400 (prices)
- **Danger**: Red-600 (delete)
- **Text**: White/Gray-400

### Responsive Design

- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 3 columns
- **Wide**: 4 columns

## 🔧 Configuration

### Vite Configuration

```typescript
// vite.config.ts
- React plugin for HMR
- Alias for @ imports (→ src/)
- Port 5173 for dev server
```

### TypeScript Configuration

```json
// tsconfig.json
- React JSX support
- Strict mode enabled
- Skip lib check for dependencies
- ES2020 target
```

### ESLint Configuration

```javascript
// eslint.config.js
- React hooks rules
- React refresh rules
- TypeScript rules
- Type-aware linting
```

## 🌟 Best Practices

### Data Management

1. **Use React Query hooks** for all API calls
2. **Let React Query handle caching** - don't duplicate
3. **Invalidate cache after mutations** - automatically done
4. **Type all API responses** - use TypeScript interfaces

### Components

1. **Keep components small and focused** - single responsibility
2. **Use custom hooks** for reusable logic
3. **Pass data via props** - avoid prop drilling with context
4. **Memoize expensive computations** - use useMemo if needed

### Forms

1. **Use React Hook Form** - efficient form state
2. **Validate on submission** - not every keystroke
3. **Show clear error messages** - help users correct input
4. **Disable submit while pending** - prevent double submissions

### Accessibility

1. **Use semantic HTML** - button, form, input
2. **Include ARIA labels** - for screen readers
3. **Keyboard navigation** - all controls accessible
4. **Color contrast** - meets WCAG standards

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

**Dependency Conflicts**
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps
```

**API Not Responding**
- Check backend is running on configured URL
- Verify CORS is enabled on backend
- Check network tab in browser DevTools

**Tests Failing**
- Run `npm install --legacy-peer-deps`
- Clear node_modules and reinstall
- Check MSW server is running in tests

**Build Issues**
```bash
# Clean build
rm -rf dist
npm run build
```

### Debug Mode

Enable debug output:

```typescript
// In components
console.log('render', props);

// In hooks
console.log('query state', result);

// In tests
const { debug } = render(<Component />);
debug();
```

## 🚀 Deployment

### Build for Production

```bash
# Create optimized build
npm run build

# Built files in: dist/
# Ready for deployment to any static hosting
```

### Deployment Options

- **Vercel** - Optimized for Next.js-like apps
- **Netlify** - Simple, built-in CI/CD
- **GitHub Pages** - Free static hosting
- **Docker** - Containerized deployment
- **AWS S3 + CloudFront** - CDN distribution

### Environment Variables

Create `.env` for different environments:

```env
VITE_API_URL=https://api.example.com
```

## 📋 Development Workflow

### Feature Development

1. Create feature branch
2. Implement component/hook
3. Add corresponding tests
4. Update documentation
5. Test locally
6. Push and create PR

### Code Review Checklist

- [ ] Tests pass (`npm test -- --run`)
- [ ] TypeScript strict mode passes
- [ ] ESLint has no issues (`npm run lint`)
- [ ] Code is documented (JSDoc comments)
- [ ] Props are typed correctly
- [ ] Hook dependencies are correct
- [ ] No console.log left in production code
- [ ] Responsive design tested

## 📄 License

This project is part of the GameStore application - a learning project.

---

## 👨‍💻 Created

March 2026 Ricardo Vega

---

**Frontend Framework**: React 19 + TypeScript + Vite
**Test Coverage**: 76 tests (100% mock coverage)
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
