import React, { useState, useEffect } from 'react';
import { getRandomTerm, getTermById } from '../data/terms';
import { getTodaysFeaturedTerm, setTodaysFeaturedTerm } from '../utils/localStorage';

/**
 * Featured Term component - displays "Term of the Day"
 * Features:
 * - Displays the same featured term for the entire day
 * - Automatically selects a new term each day
 * - Beautiful gradient card design with animations
 * - Click to view full details
 */
const FeaturedTerm = ({ onTermClick }) => {
  const [featuredTerm, setFeaturedTerm] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get or set today's featured term
    const initializeFeaturedTerm = () => {
      let todaysFeaturedTermId = getTodaysFeaturedTerm();
      
      // If no featured term for today, select a random one
      if (!todaysFeaturedTermId) {
        const randomTerm = getRandomTerm();
        todaysFeaturedTermId = randomTerm.id;
        setTodaysFeaturedTerm(todaysFeaturedTermId);
      }
      
      // Get the full term data
      const term = getTermById(todaysFeaturedTermId);
      setFeaturedTerm(term);
      setIsLoading(false);
    };

    initializeFeaturedTerm();
  }, []);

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

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto mb-8">
        <div className="glass-card p-6 animate-pulse">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-white/20 rounded-full"></div>
            <div className="h-6 bg-white/20 rounded w-48"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-white/20 rounded w-full"></div>
            <div className="h-4 bg-white/20 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!featuredTerm) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Featured Term Card */}
      <div className="relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 via-accent-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-50"></div>
        
        <div className="relative glass-card p-6 border-2 border-brand-500/30 hover:border-brand-500/50 transition-all duration-300 group cursor-pointer"
             onClick={() => onTermClick(featuredTerm)}>
          
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl animate-pulse" aria-hidden="true">⭐</span>
                <h2 className="text-lg font-semibold gradient-text">
                  Term of the Day
                </h2>
              </div>
            </div>
            
            {/* Date */}
            <div className="text-white/60 text-sm">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long',
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          </div>

          {/* Featured Term Content */}
          <div className="space-y-4">
            {/* Term Title and Icon */}
            <div className="flex items-center gap-4">
              {featuredTerm.icon && (
                <span className="text-4xl group-hover:scale-110 transition-transform duration-200 float-animation">
                  {featuredTerm.icon}
                </span>
              )}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white group-hover:text-brand-300 transition-colors duration-200 mb-2">
                  {featuredTerm.title}
                </h3>
                <span className={`category-badge ${getCategoryClass(featuredTerm.category)}`}>
                  {featuredTerm.category}
                </span>
              </div>
            </div>

            {/* Term Description */}
            <p className="text-white/80 leading-relaxed group-hover:text-white/90 transition-colors duration-200">
              {featuredTerm.shortDefinition}
            </p>

            {/* Call to Action */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-brand-400 group-hover:text-brand-300 transition-colors duration-200">
                <span className="font-medium">Explore this term</span>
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
              
              {/* Learning Tip */}
              <div className="text-white/50 text-sm flex items-center gap-1">
                <span>💡</span>
                <span>Daily learning</span>
              </div>
            </div>
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-500/10 to-accent-500/10 blur-xl" />
          </div>
        </div>
      </div>

      {/* Daily Learning Streak (Optional Enhancement) */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 glass-card">
          <span className="text-orange-400">🔥</span>
          <span className="text-white/70 text-sm">
            Keep your learning streak alive! Come back tomorrow for a new term.
          </span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedTerm;
