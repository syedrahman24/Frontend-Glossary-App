import React, { useState, useRef, useEffect } from 'react';

/**
 * Professional search bar component with keyboard shortcuts and suggestions
 * Features:
 * - Live search filtering
 * - Keyboard shortcut (/) to focus
 * - Professional glassmorphism design
 * - Search suggestions and tips
 */
const SearchBar = ({ searchQuery, onSearchChange, totalResults }) => {
  const [isFocused, setIsFocused] = useState(false);
  const searchInputRef = useRef(null);

  // Focus search input when component mounts or when called externally
  useEffect(() => {
    // Expose focus method to parent components
    if (searchInputRef.current) {
      searchInputRef.current.focusSearch = () => {
        searchInputRef.current.focus();
      };
    }
  }, []);

  const handleInputChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleClearSearch = () => {
    onSearchChange('');
    searchInputRef.current?.focus();
  };

  const quickSearchSuggestions = [
    'React Hooks', 'CSS Grid', 'JavaScript', 'Flexbox', 'Promises'
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Main Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <svg 
            className="h-6 w-6 text-white/50" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>
        
        <input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search frontend terms... (Press '/' to focus)"
          className={`search-input pl-14 pr-20 text-lg ${
            isFocused ? 'ring-2 ring-brand-500/50' : ''
          }`}
          aria-label="Search glossary terms"
        />
        
        {/* Clear button */}
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute inset-y-0 right-0 pr-6 flex items-center text-white/50 hover:text-white transition-colors duration-200"
            aria-label="Clear search"
          >
            <svg 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </button>
        )}
        
        {/* Keyboard shortcut indicator */}
        {!isFocused && !searchQuery && (
          <div className="absolute inset-y-0 right-0 pr-6 flex items-center">
            <kbd className="px-2 py-1 text-xs font-semibold text-white/40 bg-white/10 border border-white/20 rounded">
              /
            </kbd>
          </div>
        )}
      </div>

      {/* Search Results Counter */}
      {searchQuery && (
        <div className="mt-3 text-center">
          <p className="text-white/70 text-sm">
            {totalResults === 0 ? (
              <span className="text-red-400">No results found</span>
            ) : (
              <>
                Found <span className="text-brand-400 font-semibold">{totalResults}</span> 
                {totalResults === 1 ? ' term' : ' terms'} matching "{searchQuery}"
              </>
            )}
          </p>
        </div>
      )}

      {/* Quick Search Suggestions */}
      {!searchQuery && (
        <div className="mt-6 text-center animate-fade-in">
          <p className="text-white/60 text-sm mb-3">Popular searches:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {quickSearchSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => onSearchChange(suggestion)}
                className="px-3 py-1 text-xs font-medium text-white/70 bg-white/5 border border-white/20 rounded-full hover:bg-white/10 hover:text-white transition-all duration-200 hover:scale-105"
              >
                {suggestion}
              </button>
            ))}
          </div>
          
          {/* Pro Tips */}
          <div className="mt-6 p-4 glass-card max-w-2xl mx-auto">
            <h3 className="text-white/80 font-medium mb-2 flex items-center justify-center gap-2">
              <span className="text-brand-400">💡</span>
              Pro Tips
            </h3>
            <ul className="text-white/60 text-sm space-y-1">
              <li>• Press <kbd className="px-1 py-0.5 text-xs bg-white/10 rounded">/</kbd> to quickly focus the search</li>
              <li>• Search by term name, definition, or category</li>
              <li>• Click on any term card to see detailed explanation</li>
              <li>• Use the category filters to narrow down results</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
