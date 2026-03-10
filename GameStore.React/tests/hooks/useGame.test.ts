import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGame } from '../../src/hooks/useGame';
import { mockGameDetails } from '../mocks/mockData';
import { TestWrapper } from '../utils/test-utils';

describe('useGame hook', () => {
  beforeEach(() => {
    // Clear cache before each test
  });

  it('should not fetch when ID is undefined', () => {
    const { result } = renderHook(() => useGame(undefined), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.data).toBeUndefined();
  });

  it('should fetch game when ID is provided', async () => {
    const { result } = renderHook(() => useGame(1), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockGameDetails);
  });

  it('should return game with correct structure', async () => {
    const { result } = renderHook(() => useGame(1), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    const game = result.current.data;
    expect(game).toHaveProperty('id');
    expect(game).toHaveProperty('name');
    expect(game).toHaveProperty('genreId');
    expect(game).toHaveProperty('price');
    expect(game).toHaveProperty('releaseDate');
  });

  it('should refetch when ID changes', async () => {
    const { result, rerender } = renderHook(
      ({ id }: { id: number | undefined }) => useGame(id),
      {
        wrapper: TestWrapper,
        initialProps: { id: undefined },
      }
    );

    expect(result.current.isLoading).toBe(false);

    rerender({ id: 1 });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockGameDetails);
  });
});
