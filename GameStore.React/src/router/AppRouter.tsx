import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameListPage } from '../pages/GameListPage';
import { GameDetailPage } from '../pages/GameDetailPage';
import { GameFormPage } from '../pages/GameFormPage';

/**
 * AppRouter Component
 * 
 * Main router component that defines all application routes.
 * Uses React Router v6 to manage navigation and page rendering.
 * 
 * Routes:
 * - "/" - Displays the game list page (home page)
 * - "/games/:id" - Displays details for a specific game
 * - "/games/new" - Displays form to create a new game
 * - "/games/:id/edit" - Displays form to edit an existing game
 * 
 * @returns React Router component with all configured routes
 */
export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      {/* Home page - displays list of all games */}
      <Route path="/" element={<GameListPage />} />
      {/* Game detail page - displays single game information */}
      <Route path="/games/:id" element={<GameDetailPage />} />
      {/* Create new game form page */}
      <Route path="/games/new" element={<GameFormPage />} />
      {/* Edit existing game form page */}
      <Route path="/games/:id/edit" element={<GameFormPage />} />
    </Routes>
  </BrowserRouter>
);