import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGames } from '../../src/hooks/useGames';
import { mockGames } from '../mocks/mockData';
import { TestWrapper } from '../utils/test-utils';

describe('useGames hook', () => {
  beforeEach(() => {
    // Clear cache before each test if needed
  });

  it('should fetch games on mount', async () => {
    const { result } = renderHook(() => useGames(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockGames);
  });

  it('should return games with correct structure', async () => {
    const { result } = renderHook(() => useGames(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    const games = result.current.data;
    expect(games).toHaveLength(3);
    games?.forEach((game) => {
      expect(game).toHaveProperty('id');
      expect(game).toHaveProperty('name');
      expect(game).toHaveProperty('genre');
      expect(game).toHaveProperty('price');
      expect(game).toHaveProperty('releaseDate');
    });
  });

  it('should handle loading state correctly', async () => {
    const { result } = renderHook(() => useGames(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toBeDefined();
  });

  it('should not have error state on successful fetch', async () => {
    const { result } = renderHook(() => useGames(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.isError).toBe(false);
  });
});
