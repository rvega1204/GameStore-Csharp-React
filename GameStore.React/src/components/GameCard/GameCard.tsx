import type { GameSummary } from '../../types/Game';
import { useNavigate } from 'react-router-dom';

/**
 * Props for the GameCard component.
 */
interface GameCardProps {
  /** Game summary object containing id, name, genre, price, and releaseDate */
  game: GameSummary;
}

/**
 * GameCard Component
 * 
 * A clickable card that displays a game's summary information.
 * Serves as the visual representation of a game in the grid list.
 * Clicking the card navigates to the detailed game page.
 * 
 * Displays:
 * - Game name (truncated if too long)
 * - Genre badge
 * - Price in green
 * - Release date
 * 
 * @param props - Component props containing the game data
 * @returns React component displaying a single game card
 */
export const GameCard = ({ game }: GameCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/games/${game.id}`)}
      className="bg-gray-800 hover:bg-gray-700 cursor-pointer rounded-xl p-5 shadow-lg transition-colors duration-200 flex flex-col gap-2"
    >
      <h2 className="text-white text-lg font-bold truncate">{game.name}</h2>

      <span className="text-xs bg-indigo-600 text-white w-fit px-2 py-1 rounded-full">
        {game.genre}
      </span>

      <div className="flex justify-between items-center mt-2">
        <span className="text-green-400 font-semibold text-base">
          ${game.price.toFixed(2)}
        </span>
        <span className="text-gray-400 text-xs">
          {new Date(game.releaseDate).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};