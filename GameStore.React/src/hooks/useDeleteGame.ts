import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteGame } from '../api/gamesApi';

/**
 * Custom hook for deleting a game.
 * Handles the mutation to delete a game and automatically updates the cache.
 * Removes the deleted game from cache and refreshes the games list.
 *
 * @returns Mutation object with:
 *   - mutate: Function to execute the delete game operation
 *   - mutateAsync: Async function to execute the delete game operation
 *   - isPending: Whether the mutation is in progress
 *   - isError: Whether an error occurred
 *   - error: Error object if mutation failed
 *
 * @example
 * const deleteGameMutation = useDeleteGame();
 * await deleteGameMutation.mutateAsync(123); // Delete game with ID 123
 */
export const useDeleteGame = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteGame(id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: ['games', id] });
      queryClient.invalidateQueries({ queryKey: ['games'], exact: true });
    },
  });
};