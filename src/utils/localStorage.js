// Local Storage utilities for managing favorites and user preferences

const FAVORITES_KEY = 'frontend-glossary-favorites';
const FEATURED_TERM_KEY = 'frontend-glossary-featured-term';
const FEATURED_TERM_DATE_KEY = 'frontend-glossary-featured-date';

/**
 * Get user's favorite terms from localStorage
 * @returns {string[]} Array of term IDs
 */
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error);
    return [];
  }
};

/**
 * Add a term to favorites
 * @param {string} termId - The ID of the term to add
 */
export const addToFavorites = (termId) => {
  try {
    const favorites = getFavorites();
    if (!favorites.includes(termId)) {
      const updatedFavorites = [...favorites, termId];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    }
  } catch (error) {
    console.error('Error adding to favorites:', error);
  }
};

/**
 * Remove a term from favorites
 * @param {string} termId - The ID of the term to remove
 */
export const removeFromFavorites = (termId) => {
  try {
    const favorites = getFavorites();
    const updatedFavorites = favorites.filter(id => id !== termId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
  } catch (error) {
    console.error('Error removing from favorites:', error);
  }
};

/**
 * Check if a term is in favorites
 * @param {string} termId - The ID of the term to check
 * @returns {boolean}
 */
export const isFavorite = (termId) => {
  const favorites = getFavorites();
  return favorites.includes(termId);
};

/**
 * Get today's featured term (Term of the Day)
 * Returns the same term for the entire day
 * @returns {string|null} Term ID or null
 */
export const getTodaysFeaturedTerm = () => {
  try {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(FEATURED_TERM_DATE_KEY);
    const storedTermId = localStorage.getItem(FEATURED_TERM_KEY);
    
    // If it's a new day or no term is stored, we'll need a new featured term
    if (storedDate !== today || !storedTermId) {
      return null;
    }
    
    return storedTermId;
  } catch (error) {
    console.error('Error getting featured term:', error);
    return null;
  }
};

/**
 * Set today's featured term
 * @param {string} termId - The ID of the term to feature
 */
export const setTodaysFeaturedTerm = (termId) => {
  try {
    const today = new Date().toDateString();
    localStorage.setItem(FEATURED_TERM_KEY, termId);
    localStorage.setItem(FEATURED_TERM_DATE_KEY, today);
  } catch (error) {
    console.error('Error setting featured term:', error);
  }
};

/**
 * Clear all stored data (for debugging or reset functionality)
 */
export const clearAllData = () => {
  try {
    localStorage.removeItem(FAVORITES_KEY);
    localStorage.removeItem(FEATURED_TERM_KEY);
    localStorage.removeItem(FEATURED_TERM_DATE_KEY);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
