import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GameDetailPage } from '../../src/pages/GameDetailPage';
import { render } from '../utils/test-utils';
import { mockGameDetails } from '../mocks/mockData';

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ id: '1' }),
  };
});

describe('GameDetailPage Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should display loading state initially', () => {
    render(<GameDetailPage />);
    expect(screen.getByText('Loading game...')).toBeInTheDocument();
  });

  it('should display game details after loading', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading game...')).not.toBeInTheDocument();
    });

    expect(screen.getByText(mockGameDetails.name)).toBeInTheDocument();
  });

  it('should display game price', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading game...')).not.toBeInTheDocument();
    });

    const priceText = `$${mockGameDetails.price.toFixed(2)}`;
    expect(screen.getByText(priceText)).toBeInTheDocument();
  });

  it('should display price label', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading game...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Price')).toBeInTheDocument();
  });

  it('should display release date label', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading game...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Release Date')).toBeInTheDocument();
  });

  it('should display Edit button', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Edit')).toBeInTheDocument();
    });
  });

  it('should display Delete button', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Delete')).toBeInTheDocument();
    });
  });

  it('should display Back button', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('← Back')).toBeInTheDocument();
    });
  });

  it('should format release date correctly', async () => {
    render(<GameDetailPage />);

    await waitFor(() => {
      const expectedDate = new Date(
        mockGameDetails.releaseDate
      ).toLocaleDateString();
      expect(screen.getByText(expectedDate)).toBeInTheDocument();
    });
  });

  it('Edit button should be clickable', async () => {
    const user = userEvent.setup();
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Edit')).toBeInTheDocument();
    });

    const editButton = screen.getByText('Edit');
    await user.click(editButton);
  });

  it('Back button should be clickable', async () => {
    const user = userEvent.setup();
    render(<GameDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('← Back')).toBeInTheDocument();
    });

    const backButton = screen.getByText('← Back');
    await user.click(backButton);
    expect(mockNavigate).toHaveBeenCalled();
  });
});
