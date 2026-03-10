import { describe, it, expect } from 'vitest';
import { fetchAllGenres } from '../../src/api/genresApi';
import { mockGenres } from '../mocks/mockData';

describe('genresApi', () => {
  describe('fetchAllGenres', () => {
    it('should fetch all genres successfully', async () => {
      const result = await fetchAllGenres();
      expect(result).toEqual(mockGenres);
      expect(result).toHaveLength(8);
    });

    it('should return genres with correct structure', async () => {
      const result = await fetchAllGenres();
      expect(result[0]).toHaveProperty('id');
      expect(result[0]).toHaveProperty('name');
    });

    it('should contain expected genre names', async () => {
      const result = await fetchAllGenres();
      const genreNames = result.map((g) => g.name);
      expect(genreNames).toContain('Action');
      expect(genreNames).toContain('RPG');
      expect(genreNames).toContain('Adventure');
    });

    it('should return genres in correct order', async () => {
      const result = await fetchAllGenres();
      expect(result[0].name).toBe('Action');
      expect(result[1].name).toBe('RPG');
    });
  });
});
