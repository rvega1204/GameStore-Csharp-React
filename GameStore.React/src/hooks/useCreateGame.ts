import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createGame } from '../api/gamesApi';
import type { CreateGameDto } from '../types/Game';

/**
 * Custom hook for creating a new game.
 * Handles the mutation to add a game and automatically refreshes the games list.
 *
 * @returns Mutation object with:
 *   - mutate: Function to execute the create game operation
 *   - mutateAsync: Async function to execute the create game operation
 *   - isPending: Whether the mutation is in progress
 *   - isError: Whether an error occurred
 *   - error: Error object if mutation failed
 *
 * @example
 * const createGameMutation = useCreateGame();
 * await createGameMutation.mutateAsync({ name: 'Game', genreId: 1, price: 29.99, releaseDate: '2026-03-10' });
 */
export const useCreateGame = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateGameDto) => createGame(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] });
    },
  });
};