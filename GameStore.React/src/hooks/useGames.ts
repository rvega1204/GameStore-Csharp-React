import { useQuery } from '@tanstack/react-query';
import { fetchAllGames } from '../api/gamesApi';

/**
 * Custom hook for fetching all games from the API.
 * Manages caching and synchronization of the games list using React Query.
 *
 * @returns Query object containing:
 *   - data: Array of game summaries
 *   - isLoading: Whether data is currently being fetched
 *   - isError: Whether an error occurred during fetching
 *
 * @example
 * const { data: games, isLoading } = useGames();
 */
export const useGames = () =>
  useQuery({
    queryKey: ['games'],
    queryFn: fetchAllGames,
  });