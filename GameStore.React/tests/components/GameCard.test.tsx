import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { GameCard } from '../../src/components/GameCard/GameCard';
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

describe('GameCard Component', () => {
  const mockGame = mockGames[0];

  it('should render game card with game name', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText(mockGame.name)).toBeInTheDocument();
  });

  it('should render game genre', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText(mockGame.genre)).toBeInTheDocument();
  });

  it('should render game price formatted correctly', () => {
    render(<GameCard game={mockGame} />);
    const priceText = `$${mockGame.price.toFixed(2)}`;
    expect(screen.getByText(priceText)).toBeInTheDocument();
  });

  it('should render release date', () => {
    render(<GameCard game={mockGame} />);
    const expectedDate = new Date(mockGame.releaseDate).toLocaleDateString();
    expect(screen.getByText(expectedDate)).toBeInTheDocument();
  });

  it('should have clickable card element', () => {
    const { container } = render(<GameCard game={mockGame} />);
    const card = container.firstChild;
    expect(card).toHaveClass('cursor-pointer');
  });

  it('should handle card click', () => {
    const { container } = render(<GameCard game={mockGame} />);
    const card = container.querySelector('.cursor-pointer');
    expect(card).toBeInTheDocument();
    fireEvent.click(card!);
  });

  it('should display all game information', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText(mockGame.name)).toBeInTheDocument();
    expect(screen.getByText(mockGame.genre)).toBeInTheDocument();
    expect(screen.getByText(`$${mockGame.price.toFixed(2)}`)).toBeInTheDocument();
  });
});
