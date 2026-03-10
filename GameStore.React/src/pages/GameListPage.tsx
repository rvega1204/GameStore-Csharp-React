import { useGames } from '../hooks/useGames';
import { GameCard } from '../components/GameCard/GameCard';
import { useNavigate } from 'react-router-dom';

/**
 * GameListPage Component
 * 
 * Displays a paginated list of all available games in a responsive grid.
 * Provides navigation to game details and an "Add Game" button.
 * Handles loading and error states with appropriate UI feedback.
 * 
 * Features:
 * - Responsive grid layout (1-4 columns depending on screen size)
 * - Loading animation while fetching games
 * - Error handling with user-friendly message
 * - "Add Game" button for creating new games
 * - Click on game card to view details
 * 
 * @returns React component displaying the game list page
 */
export const GameListPage = () => {
  const { data: games, isLoading, isError } = useGames();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <span className="text-white text-lg animate-pulse">Loading games...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <span className="text-red-400 text-lg">Failed to load games.</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">🎮 Game Store</h1>
        <button
          onClick={() => navigate('/games/new')}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          + Add Game
        </button>
      </header>

      {games?.length === 0 ? (
        <p className="text-gray-400 text-center mt-20">No games found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {games?.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
};