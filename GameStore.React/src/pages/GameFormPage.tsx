import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useGenres } from '../hooks/useGenres';
import { useCreateGame } from '../hooks/useCreateGame';
import { useUpdateGame } from '../hooks/useUpdateGame';
import { useGame } from '../hooks/useGame';
import type { CreateGameDto } from '../types/Game';

/**
 * GameFormPage Component
 * 
 * A versatile form for both creating new games and editing existing ones.
 * Automatically detects edit mode based on the game ID in the URL.
 * Populates form fields with existing game data when in edit mode.
 * 
 * Features:
 * - Dynamic form title ("Add New Game" or "Edit Game")
 * - Validation for all input fields
 * - Real-time error display
 * - Genre dropdown populated from API
 * - Loading states for form and genres
 * - Submit button text changes based on mode and loading state
 * - Back button navigation
 * 
 * @returns React component displaying the game form page
 */
export const GameFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const gameId = id ? parseInt(id) : undefined;

  const { data: existingGame, isLoading: isLoadingGame } = useGame(gameId);
  const { data: genres, isLoading: isLoadingGenres } = useGenres();
  const createGame = useCreateGame();
  const updateGame = useUpdateGame();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateGameDto>();

  /**
   * Populates the form with existing game data when in edit mode.
   * Triggered whenever the existing game data is loaded.
   */
  useEffect(() => {
    if (existingGame) {
      reset({
        name: existingGame.name,
        genreId: existingGame.genreId,
        price: existingGame.price,
        releaseDate: existingGame.releaseDate,
      });
    }
  }, [existingGame, reset]);

  /**
   * Handles form submission for both create and update operations.
   * Calls the appropriate mutation based on the current mode.
   * Navigates back to home page after successful submission.
   */
  const onSubmit = async (formData: CreateGameDto) => {
    if (isEditMode && gameId) {
      await updateGame.mutateAsync({ id: gameId, data: formData });
    } else {
      await createGame.mutateAsync(formData);
    }
    navigate('/');
  };

  const isLoading = isLoadingGenres || (isEditMode && isLoadingGame);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <span className="text-white animate-pulse">Loading...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <div className="max-w-lg mx-auto">
        <header className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">
            {isEditMode ? 'Edit Game' : 'Add New Game'}
          </h1>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-800 rounded-xl p-6 flex flex-col gap-5"
        >
          {/* Game Name Field */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-300">Name</label>
            <input
              {...register('name', {
                required: 'Name is required',
                maxLength: { value: 60, message: 'Max 60 characters' },
              })}
              className="bg-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Game name"
            />
            {errors.name && (
              <span className="text-red-400 text-xs">{errors.name.message}</span>
            )}
          </div>

          {/* Genre Selection Field */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-300">Genre</label>
            <select
              {...register('genreId', {
                required: 'Genre is required',
                valueAsNumber: true,
              })}
              className="bg-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a genre</option>
              {genres?.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
            {errors.genreId && (
              <span className="text-red-400 text-xs">{errors.genreId.message}</span>
            )}
          </div>

          {/* Price Field */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-300">Price ($)</label>
            <input
              type="number"
              step="0.01"
              {...register('price', {
                required: 'Price is required',
                valueAsNumber: true,
                min: { value: 1, message: 'Minimum $1' },
                max: { value: 100, message: 'Maximum $100' },
              })}
              className="bg-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="59.99"
            />
            {errors.price && (
              <span className="text-red-400 text-xs">{errors.price.message}</span>
            )}
          </div>

          {/* Release Date Field */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-300">Release Date</label>
            <input
              type="date"
              {...register('releaseDate', { required: 'Release date is required' })}
              className="bg-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.releaseDate && (
              <span className="text-red-400 text-xs">{errors.releaseDate.message}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-2 rounded-lg transition-colors mt-2"
          >
            {isSubmitting
              ? 'Saving...'
              : isEditMode
              ? 'Save Changes'
              : 'Create Game'}
          </button>
        </form>
      </div>
    </div>
  );
};