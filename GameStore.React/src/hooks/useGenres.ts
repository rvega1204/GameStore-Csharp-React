import { useQuery } from '@tanstack/react-query';
import { fetchAllGenres } from '../api/genresApi';

/**
 * Custom hook for fetching all game genres.
 * Manages caching and synchronization of the genres list using React Query.
 *
 * @returns Query object containing:
 *   - data: Array of genre objects with id and name
 *   - isLoading: Whether data is currently being fetched
 *   - isError: Whether an error occurred during fetching
 *
 * @example
 * const { data: genres, isLoading } = useGenres();
 */
export const useGenres = () =>
  useQuery({
    queryKey: ['genres'],
    queryFn: fetchAllGenres,
  });