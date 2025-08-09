import React from 'react';
import { getCategories } from '../data/terms';

/**
 * Category filter component for filtering glossary terms by category
 * Features:
 * - Professional chip-style category buttons
 * - Active state indication
 * - Smooth animations and hover effects
 * - Responsive design
 */
const CategoryFilter = ({ selectedCategory, onCategoryChange, termCounts }) => {
  const categories = getCategories();
  
  // Get category-specific styling
  const getCategoryClass = (category) => {
    const baseClass = 'category-badge transition-all duration-200 cursor-pointer hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900';
    
    const categoryClasses = {
      'HTML': 'category-html',
      'CSS': 'category-css',
      'JavaScript': 'category-javascript',
      'React': 'category-react',
      'Web APIs': 'category-web-apis',
      'Performance': 'category-performance',
      'Advanced': 'category-advanced',
      'DevOps': 'category-devops',
      'Architecture': 'category-architecture'
    };
    
    const categoryClass = categoryClasses[category] || 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    const activeClass = selectedCategory === category ? 'ring-2 ring-current scale-105 shadow-lg' : '';
    
    return `${baseClass} ${categoryClass} ${activeClass}`;
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'HTML': '🏗️',
      'CSS': '🎨',
      'JavaScript': '⚡',
      'React': '⚛️',
      'Web APIs': '🌐',
      'Performance': '🚀',
      'Advanced': '🧠',
      'DevOps': '🔧',
      'Architecture': '🏛️'
    };
    return icons[category] || '📚';
  };

  return (
    <div className="w-full max-w-6xl mx-auto mb-8">
      {/* Filter Header */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-white/90 mb-2">
          Filter by Category
        </h2>
        <p className="text-white/60 text-sm">
          Choose a category to focus your learning
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-4">
        {/* All Categories Button */}
        <button
          onClick={() => onCategoryChange(null)}
          className={`${getCategoryClass(null)} ${
            selectedCategory === null 
              ? 'bg-brand-500/30 text-brand-300 border-brand-500/50 ring-2 ring-brand-500/50 scale-105' 
              : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20'
          }`}
          aria-pressed={selectedCategory === null}
        >
          <span className="mr-2">🌟</span>
          All Categories
          {termCounts?.total && (
            <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
              {termCounts.total}
            </span>
          )}
        </button>

        {/* Individual Category Buttons */}
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={getCategoryClass(category)}
            aria-pressed={selectedCategory === category}
          >
            <span className="mr-2" aria-hidden="true">
              {getCategoryIcon(category)}
            </span>
            {category}
            {termCounts?.[category] && (
              <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {termCounts[category]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Active Filter Indicator */}
      {selectedCategory && (
        <div className="text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card">
            <span className="text-white/70 text-sm">
              Showing {getCategoryIcon(selectedCategory)} {selectedCategory} terms
            </span>
            <button
              onClick={() => onCategoryChange(null)}
              className="text-white/50 hover:text-white transition-colors duration-200 ml-2"
              aria-label="Clear category filter"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Category Learning Path Suggestion */}
      {!selectedCategory && (
        <div className="mt-6 text-center animate-fade-in">
          <div className="glass-card p-4 max-w-2xl mx-auto">
            <h3 className="text-white/80 font-medium mb-2 flex items-center justify-center gap-2">
              <span className="text-accent-400">🎯</span>
              Suggested Learning Path
            </h3>
            <p className="text-white/60 text-sm mb-3">
              New to frontend development? Try this learning sequence:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['HTML', 'CSS', 'JavaScript', 'Web APIs', 'React', 'Performance', 'Advanced'].map((category, index) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-white/60 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:text-white transition-all duration-200"
                >
                  <span className="text-brand-400 font-semibold">{index + 1}</span>
                  <span>{getCategoryIcon(category)}</span>
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
