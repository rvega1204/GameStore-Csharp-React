import { setupServer } from 'msw/node';
import { handlers } from './handlers';

/**
 * MSW server setup for handling API requests during tests
 * This server intercepts all API calls and returns mock responses
 */
export const server = setupServer(...handlers);
