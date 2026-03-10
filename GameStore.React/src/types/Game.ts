/**
 * Represents a summary view of a game with essential information.
 * Used for displaying games in lists and grid views.
 */
export interface GameSummary {
  /** Unique identifier for the game */
  id: number;
  /** Name of the game */
  name: string;
  /** Genre name of the game */
  genre: string;
  /** Price of the game in USD */
  price: number;
  /** Release date of the game in ISO string format */
  releaseDate: string;
}

/**
 * Represents detailed information about a game.
 * Used for game detail pages and in-depth views.
 */
export interface GameDetails {
  /** Unique identifier for the game */
  id: number;
  /** Name of the game */
  name: string;
  /** Foreign key reference to the game's genre */
  genreId: number;
  /** Price of the game in USD */
  price: number;
  /** Release date of the game in ISO string format */
  releaseDate: string;
}

/**
 * Data transfer object for creating a new game.
 * Contains all required fields to create a game in the backend.
 */
export interface CreateGameDto {
  /** Name of the game (max 60 characters) */
  name: string;
  /** Genre ID for the game (range 1-50) */
  genreId: number;
  /** Price of the game in USD (range $1-$100) */
  price: number;
  /** Release date of the game */
  releaseDate: string;
}

/**
 * Data transfer object for updating an existing game.
 * Reuses the same structure as CreateGameDto.
 */
export type UpdateGameDto = CreateGameDto;