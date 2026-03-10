import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateGame } from '../api/gamesApi';
import type { UpdateGameDto } from '../types/Game';

/**
 * Variables required for updating a game.
 */
interface UpdateGameVariables {
  /** The ID of the game to update */
  id: number;
  /** The updated game data */
  data: UpdateGameDto;
}

/**
 * Custom hook for updating an existing game.
 * Handles the mutation to update a game and automatically refreshes the games list.
 *
 * @returns Mutation object with:
 *   - mutate: Function to execute the update game operation
 *   - mutateAsync: Async function to execute the update game operation
 *   - isPending: Whether the mutation is in progress
 *   - isError: Whether an error occurred
 *   - error: Error object if mutation failed
 *
 * @example
 * const updateGameMutation = useUpdateGame();
 * await updateGameMutation.mutateAsync({ id: 123, data: { name: 'Updated Name', ... } });
 */
export const useUpdateGame = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateGameVariables) => updateGame(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] });
    },
  });
};