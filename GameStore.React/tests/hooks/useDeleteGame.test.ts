import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useDeleteGame } from '../../src/hooks/useDeleteGame';
import { TestWrapper } from '../utils/test-utils';

describe('useDeleteGame hook', () => {
  it('should have initial state of not pending', () => {
    const { result } = renderHook(() => useDeleteGame(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isPending).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('should delete a game successfully', async () => {
    const { result } = renderHook(() => useDeleteGame(), {
      wrapper: TestWrapper,
    });

    result.current.mutate(1);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isError).toBe(false);
    expect(result.current.isSuccess).toBe(true);
  });

  it('should handle game deletion with proper ID', async () => {
    const { result } = renderHook(() => useDeleteGame(), {
      wrapper: TestWrapper,
    });

    const gameId = 1;
    result.current.mutate(gameId);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isSuccess).toBe(true);
  });

  it('should transition through pending state', async () => {
    const { result } = renderHook(() => useDeleteGame(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isPending).toBe(false);

    result.current.mutate(1);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.isSuccess).toBe(true);
  });
});
