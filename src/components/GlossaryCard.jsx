import React, { useState } from 'react';
import { isFavorite, addToFavorites, removeFromFavorites } from '../utils/localStorage';

/**
 * Professional glossary card component with glassmorphism design
 * Features:
 * - Beautiful hover animations and transitions
 * - Favorite functionality with localStorage persistence
 * - Category badges with color coding
 * - Accessible design with proper ARIA labels
 * - Click to expand functionality
 */
const GlossaryCard = ({ term, onClick }) => {
  const [isCardFavorite, setIsCardFavorite] = useState(isFavorite(term.id));
  const [isHovered, setIsHovered] = useState(false);

  // Handle favorite toggle
  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Prevent card click when clicking favorite button
    
    if (isCardFavorite) {
      removeFromFavorites(term.id);
      setIsCardFavorite(false);
    } else {
      addToFavorites(term.id);
      setIsCardFavorite(true);
    }
  };

  // Get category-specific styling
  const getCategoryClass = (category) => {
    const categoryClasses = {
      'HTML': 'category-html',
      'CSS': 'category-css',
      'JavaScript': 'category-javascript',
      'React': 'category-react',
      'Web APIs': 'category-web-apis',
      'Performance': 'category-performance',
      'Advanced': 'category-advanced'
    };
    
    return categoryClasses[category] || 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
  };

  return (
    <article
      className={`glass-card-hover cursor-pointer p-6 relative overflow-hidden group ${
        isHovered ? 'transform-gpu' : ''
      }`}
      onClick={() => onClick(term)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(term);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Learn more about ${term.title}`}
    >
      {/* Background gradient effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Card Header */}
      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Term Icon */}
          {term.icon && (
            <span 
              className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
              aria-hidden="true"
            >
              {term.icon}
            </span>
          )}
          
          {/* Term Title */}
          <h3 className="text-xl font-semibold text-white group-hover:text-brand-300 transition-colors duration-200">
            {term.title}
          </h3>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`p-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
            isCardFavorite 
              ? 'text-yellow-400 hover:text-yellow-300 hover:scale-110' 
              : 'text-white/40 hover:text-yellow-400 hover:scale-110'
          }`}
          aria-label={isCardFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg 
            className="w-5 h-5" 
            fill={isCardFavorite ? 'currentColor' : 'none'} 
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
        </button>
      </div>

      {/* Category Badge */}
      <div className="relative z-10 mb-4">
        <span className={`category-badge ${getCategoryClass(term.category)}`}>
          {term.category}
        </span>
      </div>

      {/* Term Definition */}
      <div className="relative z-10 mb-6">
        <p className="text-white/80 leading-relaxed line-clamp-3 group-hover:text-white/90 transition-colors duration-200">
          {term.shortDefinition}
        </p>
      </div>

      {/* Card Footer */}
      <div className="relative z-10 flex items-center justify-between">
        {/* Learn More Indicator */}
        <div className="flex items-center gap-2 text-brand-400 group-hover:text-brand-300 transition-colors duration-200">
          <span className="text-sm font-medium">Learn more</span>
          <svg 
            className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </div>

        {/* Difficulty Indicator (if available) */}
        {term.difficulty && (
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < term.difficulty 
                    ? 'bg-brand-400' 
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-500/10 to-accent-500/10 blur-xl" />
      </div>

      {/* Click Ripple Effect */}
      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-white/10 scale-0 group-active:scale-100 transition-transform duration-150 rounded-xl" />
      </div>
    </article>
  );
};

export default GlossaryCard;
