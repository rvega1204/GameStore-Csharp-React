import axios from 'axios';
import type { GameSummary, GameDetails, CreateGameDto, UpdateGameDto } from '../types/Game';

/** Axios HTTP client configured with the API base URL */
const httpClient = axios.create({ baseURL: '/api' });

/**
 * Fetches all available games from the API.
 * @returns Promise containing an array of game summaries
 */
export const fetchAllGames = (): Promise<GameSummary[]> =>
  httpClient.get<GameSummary[]>('/games').then((res) => res.data);

/**
 * Fetches detailed information for a specific game by ID.
 * @param id - The unique identifier of the game to fetch
 * @returns Promise containing the game details
 */
export const fetchGameById = (id: number): Promise<GameDetails> =>
  httpClient.get<GameDetails>(`/games/${id}`).then((res) => res.data);

/**
 * Creates a new game in the database.
 * @param data - The game data (name, genreId, price, releaseDate)
 * @returns Promise containing the created game with its assigned ID
 */
export const createGame = (data: CreateGameDto): Promise<GameDetails> =>
  httpClient.post<GameDetails>('/games', data).then((res) => res.data);

/**
 * Updates an existing game with new information.
 * @param id - The unique identifier of the game to update
 * @param data - The updated game data
 * @returns Promise that resolves when the update is complete
 */
export const updateGame = (id: number, data: UpdateGameDto): Promise<void> =>
  httpClient.put(`/games/${id}`, data).then(() => undefined);

/**
 * Deletes a game from the database.
 * @param id - The unique identifier of the game to delete
 * @returns Promise that resolves when the deletion is complete
 */
export const deleteGame = (id: number): Promise<void> =>
  httpClient.delete(`/games/${id}`).then(() => undefined);