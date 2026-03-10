import axios from 'axios';
import type { Genre } from '../types/Genre';

/** Axios HTTP client configured with the API base URL */
const httpClient = axios.create({ baseURL: '/api' });

/**
 * Fetches all available game genres from the API.
 * @returns Promise containing an array of all genres
 */
export const fetchAllGenres = (): Promise<Genre[]> =>
  httpClient.get<Genre[]>('/genres').then((res) => res.data);
