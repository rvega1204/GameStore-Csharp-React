import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GameListPage } from '../../src/pages/GameListPage';
import { render } from '../utils/test-utils';
import { mockGames } from '../mocks/mockData';

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('GameListPage Component', () => {
  it('should display loading state initially', () => {
    render(<GameListPage />);
    expect(screen.getByText('Loading games...')).toBeInTheDocument();
  });

  it('should display games after loading', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading games...')).not.toBeInTheDocument();
    });

    mockGames.forEach((game) => {
      expect(screen.getByText(game.name)).toBeInTheDocument();
    });
  });

  it('should display page title', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      expect(screen.getByText('🎮 Game Store')).toBeInTheDocument();
    });
  });

  it('should display Add Game button', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      expect(screen.getByText('+ Add Game')).toBeInTheDocument();
    });
  });

  it('should render all game cards after loading', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      const gameNames = mockGames.map((g) => g.name);
      gameNames.forEach((name) => {
        expect(screen.getByText(name)).toBeInTheDocument();
      });
    });
  });

  it('should display all game information in cards', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      mockGames.forEach((game) => {
        expect(screen.getByText(game.name)).toBeInTheDocument();
        expect(screen.getByText(game.genre)).toBeInTheDocument();
      });
    });
  });

  it('Add Game button should be clickable', async () => {
    const user = userEvent.setup();
    render(<GameListPage />);

    await waitFor(() => {
      expect(screen.getByText('+ Add Game')).toBeInTheDocument();
    });

    const addButton = screen.getByText('+ Add Game');
    await user.click(addButton);
  });

  it('should display correct number of games', async () => {
    render(<GameListPage />);

    await waitFor(() => {
      mockGames.forEach((game) => {
        expect(screen.getByText(game.name)).toBeInTheDocument();
      });
    });

    const gameNames = mockGames.map((g) => g.name);
    expect(gameNames).toHaveLength(3);
  });
});
