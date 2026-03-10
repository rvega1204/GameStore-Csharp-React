import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useCreateGame } from '../../src/hooks/useCreateGame';
import { TestWrapper } from '../utils/test-utils';

describe('useCreateGame hook', () => {
  it('should have initial state of not pending', () => {
    const { result } = renderHook(() => useCreateGame(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isPending).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('should create a game successfully', async () => {
    const { result } = renderHook(() => useCreateGame(), {
      wrapper: TestWrapper,
    });

    const newGame = {
      name: 'New Game',
      genreId: 1,
      price: 49.99,
      releaseDate: '2024-01-01',
    };

    result.current.mutate(newGame);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isError).toBe(false);
  });

  it('should handle game creation with proper data', async () => {
    const { result } = renderHook(() => useCreateGame(), {
      wrapper: TestWrapper,
    });

    const gameData = {
      name: 'Test Game',
      genreId: 2,
      price: 39.99,
      releaseDate: '2024-03-10',
    };

    result.current.mutate(gameData);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.data).toBeDefined();
    expect(result.current.isSuccess).toBe(true);
  });
});
