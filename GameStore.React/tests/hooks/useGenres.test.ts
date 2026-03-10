import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGenres } from '../../src/hooks/useGenres';
import { mockGenres } from '../mocks/mockData';
import { TestWrapper } from '../utils/test-utils';

describe('useGenres hook', () => {
  it('should fetch genres on mount', async () => {
    const { result } = renderHook(() => useGenres(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockGenres);
  });

  it('should return genres with correct structure', async () => {
    const { result } = renderHook(() => useGenres(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    const genres = result.current.data;
    expect(genres).toHaveLength(8);
    genres?.forEach((genre) => {
      expect(genre).toHaveProperty('id');
      expect(genre).toHaveProperty('name');
    });
  });

  it('should have correct genre data', async () => {
    const { result } = renderHook(() => useGenres(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data?.[0]).toEqual({ id: 1, name: 'Action' });
    expect(result.current.data?.[1]).toEqual({ id: 2, name: 'RPG' });
  });

  it('should not have error on successful fetch', async () => {
    const { result } = renderHook(() => useGenres(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.isError).toBe(false);
  });
});
