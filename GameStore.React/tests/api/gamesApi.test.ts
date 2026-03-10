import { describe, it, expect } from 'vitest';
import {
  fetchAllGames,
  fetchGameById,
  createGame,
  updateGame,
  deleteGame,
} from '../../src/api/gamesApi';
import { mockGames, mockGameDetails } from '../mocks/mockData';

describe('gamesApi', () => {
  describe('fetchAllGames', () => {
    it('should fetch all games successfully', async () => {
      const result = await fetchAllGames();
      expect(result).toEqual(mockGames);
      expect(result).toHaveLength(3);
    });

    it('should return games with correct structure', async () => {
      const result = await fetchAllGames();
      expect(result[0]).toHaveProperty('id');
      expect(result[0]).toHaveProperty('name');
      expect(result[0]).toHaveProperty('genre');
      expect(result[0]).toHaveProperty('price');
      expect(result[0]).toHaveProperty('releaseDate');
    });
  });

  describe('fetchGameById', () => {
    it('should fetch a specific game by ID', async () => {
      const result = await fetchGameById(1);
      expect(result).toEqual(mockGameDetails);
    });

    it('should return game with correct structure', async () => {
      const result = await fetchGameById(1);
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('genreId');
      expect(result).toHaveProperty('price');
      expect(result).toHaveProperty('releaseDate');
    });

    it('should throw error when game not found', async () => {
      await expect(fetchGameById(999)).rejects.toThrow();
    });
  });

  describe('createGame', () => {
    it('should create a new game successfully', async () => {
      const newGame = {
        name: 'New Game',
        genreId: 1,
        price: 49.99,
        releaseDate: '2024-01-01',
      };

      const result = await createGame(newGame);
      expect(result).toHaveProperty('id');
      expect(result.name).toBe(newGame.name);
      expect(result.price).toBe(newGame.price);
    });

    it('should return created game with all fields', async () => {
      const newGame = {
        name: 'Test Game',
        genreId: 2,
        price: 39.99,
        releaseDate: '2024-03-10',
      };

      const result = await createGame(newGame);
      expect(result).toMatchObject(newGame);
    });
  });

  describe('updateGame', () => {
    it('should update a game successfully', async () => {
      const updatedData = {
        name: 'Updated Game',
        genreId: 2,
        price: 44.99,
        releaseDate: '2023-06-15',
      };

      const result = await updateGame(1, updatedData);
      expect(result).toBeUndefined();
    });

    it('should throw error when updating non-existent game', async () => {
      const updatedData = {
        name: 'Game',
        genreId: 1,
        price: 29.99,
        releaseDate: '2024-01-01',
      };

      await expect(updateGame(999, updatedData)).rejects.toThrow();
    });
  });

  describe('deleteGame', () => {
    it('should delete a game successfully', async () => {
      const result = await deleteGame(1);
      expect(result).toBeUndefined();
    });

    it('should throw error when deleting non-existent game', async () => {
      await expect(deleteGame(999)).rejects.toThrow();
    });
  });
});
