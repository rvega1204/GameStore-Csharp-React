import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useUpdateGame } from '../../src/hooks/useUpdateGame';
import { TestWrapper } from '../utils/test-utils';

describe('useUpdateGame hook', () => {
  it('should have initial state of not pending', () => {
    const { result } = renderHook(() => useUpdateGame(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isPending).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('should update a game successfully', async () => {
    const { result } = renderHook(() => useUpdateGame(), {
      wrapper: TestWrapper,
    });

    const updateData = {
      id: 1,
      data: {
        name: 'Updated Game',
        genreId: 2,
        price: 44.99,
        releaseDate: '2023-06-15',
      },
    };

    result.current.mutate(updateData);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isError).toBe(false);
    expect(result.current.isSuccess).toBe(true);
  });

  it('should handle game update with proper structure', async () => {
    const { result } = renderHook(() => useUpdateGame(), {
      wrapper: TestWrapper,
    });

    const gameUpdate = {
      id: 1,
      data: {
        name: 'Game Update Test',
        genreId: 3,
        price: 54.99,
        releaseDate: '2024-01-01',
      },
    };

    result.current.mutate(gameUpdate);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isSuccess).toBe(true);
  });
});
