import '@testing-library/jest-dom';
import { server } from './mocks/server';
import { beforeAll, afterEach, afterAll, vi } from 'vitest';

// Enable request mocking before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset any pending mocks after each test
afterEach(() => {
  server.resetHandlers();
  vi.clearAllMocks();
});

// Disable request mocking after all tests
afterAll(() => server.close());
