import React, { useState, useEffect } from 'react';
import { getFavorites } from '../utils/localStorage';
import { getTermById } from '../data/terms';

/**
 * Favorites toggle component for viewing bookmarked terms
 * Features:
 * - Toggle between all terms and favorites view
 * - Shows favorite count with animation
 * - Professional design with glassmorphism
 * - Empty state for when no favorites exist
 */
const FavoritesToggle = ({ showFavoritesOnly, onToggleFavorites, onTermClick }) => {
  const [favoriteTerms, setFavoriteTerms] = useState([]);
  const [favoriteCount, setFavoriteCount] = useState(0);

  // Update favorites when component mounts or when favorites change
  useEffect(() => {
    const updateFavorites = () => {
      const favoriteIds = getFavorites();
      const terms = favoriteIds.map(id => getTermById(id)).filter(Boolean);
      setFavoriteTerms(terms);
      setFavoriteCount(favoriteIds.length);
    };

    updateFavorites();
    
    // Listen for storage changes (when favorites are updated in other components)
    const handleStorageChange = () => {
      updateFavorites();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('favoritesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
    };
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto mb-8">
      {/* Toggle Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={onToggleFavorites}
          className={`relative flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
            showFavoritesOnly
              ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border border-yellow-500/30 shadow-neon-purple'
              : 'bg-white/10 text-white/70 border border-white/20 hover:bg-white/20 hover:text-white'
          }`}
          aria-pressed={showFavoritesOnly}
        >
          <svg 
            className={`w-5 h-5 transition-all duration-200 ${
              showFavoritesOnly ? 'text-yellow-400 scale-110' : 'text-white/50'
            }`}
            fill={showFavoritesOnly ? 'currentColor' : 'none'}
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" 
            />
          </svg>
          
          <span>
            {showFavoritesOnly ? 'Show All Terms' : 'Show Favorites'}
          </span>
          
          {/* Favorite Count Badge */}
          {favoriteCount > 0 && (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              showFavoritesOnly 
                ? 'bg-yellow-400/20 text-yellow-200' 
                : 'bg-white/20 text-white/80'
            }`}>
              {favoriteCount}
            </span>
          )}
        </button>
      </div>

      {/* Favorites View Content */}
      {showFavoritesOnly && (
        <div className="animate-fade-in">
          {favoriteCount === 0 ? (
            /* Empty State */
            <div className="text-center py-12">
              <div className="glass-card p-8 max-w-md mx-auto">
                <div className="text-6xl mb-4 opacity-50">⭐</div>
                <h3 className="text-xl font-semibold text-white/90 mb-3">
                  No Favorites Yet
                </h3>
                <p className="text-white/60 mb-6">
                  Start building your personal learning collection by clicking the star icon on any term card.
                </p>
                <button
                  onClick={onToggleFavorites}
                  className="btn-primary"
                >
                  Browse All Terms
                </button>
              </div>
            </div>
          ) : (
            /* Favorites Header */
            <div className="text-center mb-6">
              <div className="glass-card p-4 max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold text-white/90 mb-2 flex items-center justify-center gap-2">
                  <span className="text-yellow-400">⭐</span>
                  Your Learning Collection
                </h2>
                <p className="text-white/60 text-sm">
                  {favoriteCount} term{favoriteCount !== 1 ? 's' : ''} saved for quick reference
                </p>
                
                {/* Quick Actions */}
                <div className="flex justify-center gap-3 mt-4">
                  <button
                    onClick={() => {
                      // Could implement export functionality
                      const favoritesList = favoriteTerms.map(term => 
                        `${term.title}: ${term.shortDefinition}`
                      ).join('\n\n');
                      
                      navigator.clipboard.writeText(favoritesList);
                      // Could show toast notification here
                    }}
                    className="btn-ghost text-sm"
                    title="Copy favorites list to clipboard"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Export List
                  </button>
                  
                  <button
                    onClick={() => {
                      // Could implement study mode
                      if (favoriteTerms.length > 0) {
                        const randomFavorite = favoriteTerms[Math.floor(Math.random() * favoriteTerms.length)];
                        onTermClick(randomFavorite);
                      }
                    }}
                    className="btn-ghost text-sm"
                    title="Study a random favorite term"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Study Mode
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FavoritesToggle;
