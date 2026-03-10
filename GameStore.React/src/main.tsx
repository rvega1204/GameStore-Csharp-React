/**
 * GameStore React Application Entry Point
 * 
 * Configures and initializes the React application with:
 * - React Query (TanStack Query) for server state management and caching
 * - React Router for client-side routing
 * - Global styling
 * 
 * The app is rendered in strict mode to help identify potential issues during development.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRouter } from './router/AppRouter';
import './index.css';

/** Create a React Query client for managing server state */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      gcTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

/**
 * Render the application root
 * - Wraps the app in StrictMode for development checks
 * - Provides React Query client for all components
 * - Loads the main router component
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  </React.StrictMode>
);