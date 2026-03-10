/**
 * Represents a game genre/category.
 * Used to categorize and filter games by type (e.g., Action, RPG, Strategy).
 */
export interface Genre {
  /** Unique identifier for the genre */
  id: number;
  /** Name of the genre (e.g., 'Action', 'RPG', 'Strategy') */
  name: string;
}
