import { http, HttpResponse } from 'msw';
import { mockGames, mockGameDetails, mockGenres } from './mockData';

/** Base URL for the API */
const API_BASE = '/api';

/**
 * MSW request handlers for mocking the GameStore API
 */
export const handlers = [
  // GET all games
  http.get(`${API_BASE}/games`, () => {
    return HttpResponse.json(mockGames);
  }),

  // GET single game by ID
  http.get(`${API_BASE}/games/:id`, ({ params }) => {
    const gameId = parseInt(params.id as string);
    if (gameId === 1) {
      return HttpResponse.json(mockGameDetails);
    }
    return HttpResponse.json(
      { message: 'Game not found' },
      { status: 404 }
    );
  }),

  // POST - Create new game
  http.post(`${API_BASE}/games`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json(
      {
        id: 4,
        ...body,
      },
      { status: 201 }
    );
  }),

  // PUT - Update game
  http.put(`${API_BASE}/games/:id`, async ({ params }) => {
    const gameId = parseInt(params.id as string);
    if (gameId === 1) {
      return HttpResponse.json(null);
    }
    return HttpResponse.json(
      { message: 'Game not found' },
      { status: 404 }
    );
  }),

  // DELETE - Delete game
  http.delete(`${API_BASE}/games/:id`, ({ params }) => {
    const gameId = parseInt(params.id as string);
    if (gameId === 1) {
      return HttpResponse.json(null, { status: 204 });
    }
    return HttpResponse.json(
      { message: 'Game not found' },
      { status: 404 }
    );
  }),

  // GET all genres
  http.get(`${API_BASE}/genres`, () => {
    return HttpResponse.json(mockGenres);
  }),
];
