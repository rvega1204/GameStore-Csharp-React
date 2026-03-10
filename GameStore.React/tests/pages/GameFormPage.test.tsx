import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GameFormPage } from '../../src/pages/GameFormPage';
import { render } from '../utils/test-utils';
import { mockGenres } from '../mocks/mockData';

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ id: undefined }),
  };
});

describe('GameFormPage Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should display loading state initially', () => {
    render(<GameFormPage />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should display Add New Game title in create mode', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Add New Game')).toBeInTheDocument();
  });

  it('should display all form labels', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Genre')).toBeInTheDocument();
    expect(screen.getByText('Price ($)')).toBeInTheDocument();
    expect(screen.getByText('Release Date')).toBeInTheDocument();
  });

  it('should display name input field', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(
      screen.getByPlaceholderText('Game name')
    ).toBeInTheDocument();
  });

  it('should display genre select dropdown', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    const selectElement = screen.getByDisplayValue('Select a genre');
    expect(selectElement).toBeInTheDocument();
  });

  it('should populate genre options from API', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    mockGenres.forEach((genre) => {
      expect(screen.getByText(genre.name)).toBeInTheDocument();
    });
  });

  it('should display price input field', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(
      screen.getByPlaceholderText('59.99')
    ).toBeInTheDocument();
  });

  it('should display release date input field', async () => {
    const { container } = render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    const dateInput = container.querySelector('input[type="date"]');
    expect(dateInput).toBeInTheDocument();
  });

  it('should display Create Game submit button in create mode', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Create Game')).toBeInTheDocument();
  });

  it('should display Back button', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(screen.getByText('← Back')).toBeInTheDocument();
  });

  it('should allow filling form inputs', async () => {
    const user = userEvent.setup();
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    const nameInput = screen.getByPlaceholderText('Game name') as HTMLInputElement;
    await user.type(nameInput, 'New Game');
    expect(nameInput.value).toBe('New Game');
  });

  it('Back button should be clickable', async () => {
    const user = userEvent.setup();
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    const backButton = screen.getByText('← Back');
    await user.click(backButton);
    expect(mockNavigate).toHaveBeenCalled();
  });

  it('should display genre options as clickable elements', async () => {
    render(<GameFormPage />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    mockGenres.forEach((genre) => {
      const option = screen.getByText(genre.name);
      expect(option).toBeInTheDocument();
    });
  });
});
