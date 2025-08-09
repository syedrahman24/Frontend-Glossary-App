import React, { useState, useEffect, useRef } from 'react';
import { glossaryTerms, searchTerms, getTermsByCategory, getCategories } from './data/terms';
import { setupKeyboardShortcuts } from './utils/keyboardShortcuts';
import { getFavorites } from './utils/localStorage';

// Components
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import GlossaryCard from './components/GlossaryCard';
import GlossaryModal from './components/GlossaryModal';
import FeaturedTerm from './components/FeaturedTerm';
import FavoritesToggle from './components/FavoritesToggle';

/**
 * Main App Component - Frontend Glossary App
 * 
 * A professional, FAANG-level frontend glossary application with:
 * - Dark theme with glassmorphism design
 * - Real-time search and filtering
 * - Favorites system with localStorage
 * - Featured "Term of the Day"
 * - Keyboard shortcuts and accessibility
 * - Responsive design for all devices
 */
function App() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [filteredTerms, setFilteredTerms] = useState(glossaryTerms);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  // Refs
  const searchBarRef = useRef(null);

  // Filter terms based on search query, category, and favorites
  useEffect(() => {
    let terms = glossaryTerms;

    // Apply search filter
    if (searchQuery) {
      terms = searchTerms(searchQuery);
    }

    // Apply category filter
    if (selectedCategory) {
      terms = terms.filter(term => term.category === selectedCategory);
    }

    // Apply favorites filter
    if (showFavoritesOnly) {
      const favoriteIds = getFavorites();
      terms = terms.filter(term => favoriteIds.includes(term.id));
    }

    setFilteredTerms(terms);
    
    // Update search count for header
    if (searchQuery || selectedCategory || showFavoritesOnly) {
      setSearchCount(prev => prev + 1);
    }
  }, [searchQuery, selectedCategory, showFavoritesOnly]);

  // Set up keyboard shortcuts
  useEffect(() => {
    const cleanup = setupKeyboardShortcuts({
      onSearchFocus: () => {
        // Focus search bar when '/' is pressed
        if (searchBarRef.current?.searchInputRef?.current) {
          searchBarRef.current.searchInputRef.current.focus();
        }
      },
      onEscapePress: () => {
        // Close modal or clear search when 'Escape' is pressed
        if (isModalOpen) {
          handleCloseModal();
        } else if (searchQuery) {
          setSearchQuery('');
        } else if (selectedCategory) {
          setSelectedCategory(null);
        } else if (showFavoritesOnly) {
          setShowFavoritesOnly(false);
        }
      }
    });

    return cleanup;
  }, [isModalOpen, searchQuery, selectedCategory, showFavoritesOnly]);

  // Event handlers
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleTermClick = (term) => {
    setSelectedTerm(term);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTerm(null);
  };

  const handleToggleFavorites = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
    // Clear other filters when toggling favorites
    if (!showFavoritesOnly) {
      setSearchQuery('');
      setSelectedCategory(null);
    }
  };

  // Calculate term counts for category filter
  const getTermCounts = () => {
    const categories = getCategories();
    const counts = { total: glossaryTerms.length };
    
    categories.forEach(category => {
      counts[category] = getTermsByCategory(category).length;
    });
    
    return counts;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-4 px-4">
          <div className="max-w-6xl mx-auto text-center">
            {/* Logo and Title */}
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="gradient-text">Frontend</span>
                <span className="text-white ml-3">Glossary</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Master frontend development with our comprehensive, beautifully designed glossary. 
                Learn, explore, and bookmark your way to expertise.
              </p>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-6 mb-8">
              <div className="glass-card px-4 py-2">
                <div className="text-brand-400 font-semibold text-lg">{glossaryTerms.length}</div>
                <div className="text-white/60 text-sm">Terms</div>
              </div>
              <div className="glass-card px-4 py-2">
                <div className="text-accent-400 font-semibold text-lg">{getCategories().length}</div>
                <div className="text-white/60 text-sm">Categories</div>
              </div>
              <div className="glass-card px-4 py-2">
                <div className="text-purple-400 font-semibold text-lg">{searchCount}</div>
                <div className="text-white/60 text-sm">Searches</div>
              </div>
            </div>
          </div>
        </header>

        {/* Main App Content */}
        <main className="px-4 pb-12">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Featured Term of the Day */}
            {!showFavoritesOnly && !searchQuery && !selectedCategory && (
              <FeaturedTerm onTermClick={handleTermClick} />
            )}

            {/* Search Bar */}
            <SearchBar
              ref={searchBarRef}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              totalResults={filteredTerms.length}
            />

            {/* Favorites Toggle */}
            <FavoritesToggle
              showFavoritesOnly={showFavoritesOnly}
              onToggleFavorites={handleToggleFavorites}
              onTermClick={handleTermClick}
            />

            {/* Category Filter */}
            {!showFavoritesOnly && (
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
                termCounts={getTermCounts()}
              />
            )}

            {/* Terms Grid */}
            <section className="w-full">
              {filteredTerms.length > 0 ? (
                <>
                  {/* Results Header */}
                  <div className="mb-6 text-center">
                    <h2 className="text-xl font-semibold text-white/90 mb-2">
                      {showFavoritesOnly ? 'Your Favorite Terms' : 
                       selectedCategory ? `${selectedCategory} Terms` :
                       searchQuery ? 'Search Results' : 'All Terms'}
                    </h2>
                    <p className="text-white/60 text-sm">
                      {filteredTerms.length} term{filteredTerms.length !== 1 ? 's' : ''} 
                      {searchQuery && ` matching "${searchQuery}"`}
                    </p>
                  </div>

                  {/* Terms Grid */}
                  <div className="grid grid-auto-fit gap-6 animate-fade-in">
                    {filteredTerms.map((term, index) => (
                      <div
                        key={term.id}
                        className="animate-slide-up"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <GlossaryCard
                          term={term}
                          onClick={handleTermClick}
                        />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* No Results State */
                <div className="text-center py-16">
                  <div className="glass-card p-8 max-w-md mx-auto">
                    <div className="text-6xl mb-4 opacity-50">🔍</div>
                    <h3 className="text-xl font-semibold text-white/90 mb-3">
                      No Terms Found
                    </h3>
                    <p className="text-white/60 mb-6">
                      {searchQuery ? (
                        <>Try adjusting your search or browse by category.</>
                      ) : showFavoritesOnly ? (
                        <>You haven't bookmarked any terms yet.</>
                      ) : (
                        <>No terms match the current filters.</>
                      )}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="btn-secondary"
                        >
                          Clear Search
                        </button>
                      )}
                      {selectedCategory && (
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className="btn-secondary"
                        >
                          Clear Filter
                        </button>
                      )}
                      {showFavoritesOnly && (
                        <button
                          onClick={() => setShowFavoritesOnly(false)}
                          className="btn-primary"
                        >
                          Browse All Terms
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Learning Tips Section */}
            {!searchQuery && !selectedCategory && !showFavoritesOnly && (
              <section className="mt-16">
                <div className="glass-card p-6 max-w-4xl mx-auto">
                  <h2 className="text-xl font-semibold text-white/90 mb-4 text-center flex items-center justify-center gap-2">
                    <span className="text-brand-400">🚀</span>
                    Level Up Your Frontend Skills
                  </h2>
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl mb-2">📚</div>
                      <h3 className="font-medium text-white/90 mb-2">Learn Daily</h3>
                      <p className="text-white/60 text-sm">
                        Check out the featured term each day to build consistent learning habits.
                      </p>
                    </div>
                    <div>
                      <div className="text-2xl mb-2">⭐</div>
                      <h3 className="font-medium text-white/90 mb-2">Save Favorites</h3>
                      <p className="text-white/60 text-sm">
                        Bookmark important terms to create your personal reference collection.
                      </p>
                    </div>
                    <div>
                      <div className="text-2xl mb-2">🎯</div>
                      <h3 className="font-medium text-white/90 mb-2">Focus Learning</h3>
                      <p className="text-white/60 text-sm">
                        Use category filters to focus on specific areas like React or CSS.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </main>

        {/* Enhanced Professional Footer */}
        <footer className="py-12 px-4 border-t border-white/10 mt-16 bg-gradient-to-t from-dark-950 to-transparent">
          <div className="max-w-6xl mx-auto">
            {/* Main Footer Content */}
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Brand Section */}
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold gradient-text mb-3">
                  Frontend Glossary
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Empowering developers with knowledge,
                  <br />one term at a time.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="text-center">
                <h4 className="text-white/80 font-semibold mb-3">Learning Hub</h4>
                <div className="flex justify-center gap-6">
                  <div>
                    <div className="text-brand-400 font-bold text-lg">{glossaryTerms.length}+</div>
                    <div className="text-white/50 text-xs">Terms</div>
                  </div>
                  <div>
                    <div className="text-accent-400 font-bold text-lg">{getCategories().length}</div>
                    <div className="text-white/50 text-xs">Categories</div>
                  </div>
                  <div>
                    <div className="text-purple-400 font-bold text-lg">∞</div>
                    <div className="text-white/50 text-xs">Possibilities</div>
                  </div>
                </div>
              </div>

              {/* Developer Section */}
              <div className="text-center md:text-right">
                <h4 className="text-white/80 font-semibold mb-3">Crafted By</h4>
                <div className="glass-card inline-block px-4 py-3 rounded-lg">
                  <p className="text-white font-medium mb-1">
                    🚀 Syed Rahman
                  </p>
                  <p className="text-white/60 text-sm">
                    Building the future, one line at a time
                  </p>
                </div>
              </div>
            </div>

            {/* Hook Lines Section */}
            <div className="text-center mb-8">
              <div className="glass-card p-6 max-w-4xl mx-auto">
                <h4 className="text-white/90 font-semibold mb-4 flex items-center justify-center gap-2">
                  <span className="text-brand-400">💡</span>
                  Why Frontend Glossary?
                </h4>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                  <div>
                    <div className="text-brand-400 font-medium mb-2">📚 Learn Faster</div>
                    <p className="text-white/60">
                      Skip the confusion. Get straight to the point with clear, concise definitions.
                    </p>
                  </div>
                  <div>
                    <div className="text-accent-400 font-medium mb-2">🎯 Stay Focused</div>
                    <p className="text-white/60">
                      Organized by categories. Find exactly what you need, when you need it.
                    </p>
                  </div>
                  <div>
                    <div className="text-purple-400 font-medium mb-2">🚀 Level Up</div>
                    <p className="text-white/60">
                      From beginner to expert. Your personal frontend knowledge companion.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="flex justify-center gap-6 text-white/40 text-sm mb-6">
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">/</kbd>
                Quick Search
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">ESC</kbd>
                Close Modal
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">⭐</kbd>
                Bookmark Terms
              </span>
            </div>

            {/* Bottom Section */}
            <div className="text-center border-t border-white/5 pt-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-white/50 text-sm">
                  © 2025 Frontend Glossary. Built with ❤️ and lots of ☕
                </p>
                <div className="flex items-center gap-4 text-white/40 text-sm">
                  <span className="flex items-center gap-1">
                    <span className="text-brand-400">⚛️</span>
                    React 18
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-cyan-400">🎨</span>
                    TailwindCSS
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-purple-400">✨</span>
                    FAANG-Level
                  </span>
                </div>
              </div>
              
              {/* Inspirational Quote */}
              <div className="mt-6 text-center">
                <p className="text-white/30 text-xs italic">
                  "The best way to learn is to teach. The best way to teach is to build." - Syed Rahman
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Modal */}
      <GlossaryModal
        term={selectedTerm}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
