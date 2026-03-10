import { useQuery } from '@tanstack/react-query';
import { fetchGameById } from '../api/gamesApi';

/**
 * Custom hook for fetching a single game by ID.
 * Only executes the query when an ID is provided.
 *
 * @param id - The game ID to fetch. Query is disabled if undefined.
 * @returns Query object containing:
 *   - data: Game details object
 *   - isLoading: Whether data is currently being fetched
 *   - isError: Whether an error occurred during fetching
 *
 * @example
 * const { data: game } = useGame(123);
 * const { data: game } = useGame(undefined); // Won't execute query
 */
export const useGame = (id: number | undefined) =>
  useQuery({
    queryKey: ['games', id],
    queryFn: () => fetchGameById(id!),
    enabled: Boolean(id),
  });