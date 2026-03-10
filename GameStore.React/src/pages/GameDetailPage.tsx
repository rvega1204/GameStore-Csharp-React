import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import { useDeleteGame } from '../hooks/useDeleteGame';

/**
 * GameDetailPage Component
 * 
 * Displays detailed information about a single game.
 * Allows users to view game details, edit, or delete the game.
 * Retrieves the game ID from the URL route parameter.
 * 
 * Features:
 * - Displays game name, price, and release date
 * - Edit button to navigate to edit form
 * - Delete button with confirmation dialog
 * - Back button to return to previous page
 * - Loading and error states with user feedback
 * 
 * @returns React component displaying the game detail page
 */
export const GameDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const gameId = id ? parseInt(id) : undefined;

  const { data: game, isLoading, isError } = useGame(gameId);
  const deleteGame = useDeleteGame();

  /**
   * Handles the delete action with confirmation.
   * Shows a confirmation dialog before deleting the game.
   * Navigates back to home page upon successful deletion.
   */
  const handleDelete = async () => {
    if (!gameId) return;
    const confirmed = window.confirm(`Delete "${game?.name}"?`);
    if (!confirmed) return;
    navigate('/');
    await deleteGame.mutateAsync(gameId);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <span className="text-white animate-pulse">Loading game...</span>
      </div>
    );
  }

  if (isError || !game) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <span className="text-red-400">Game not found.</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-white mb-6 inline-block transition-colors"
        >
          ← Back
        </button>

        <div className="bg-gray-800 rounded-xl p-6 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{game.name}</h1>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Price</span>
              <span className="text-green-400 font-semibold text-lg">
                ${game.price.toFixed(2)}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Release Date</span>
              <span>{new Date(game.releaseDate).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => navigate(`/games/${gameId}/edit`)}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg font-medium transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={deleteGame.isPending}
              className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white py-2 rounded-lg font-medium transition-colors"
            >
              {deleteGame.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};