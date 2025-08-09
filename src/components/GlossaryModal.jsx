import React, { useEffect, useRef } from 'react';
import { handleModalKeyboard } from '../utils/keyboardShortcuts';

/**
 * Professional modal component for displaying detailed term information
 * Features:
 * - Full-screen responsive modal with glassmorphism design
 * - Keyboard navigation (ESC to close, Tab trapping)
 * - Code syntax highlighting
 * - External links to learning resources
 * - Smooth animations and transitions
 * - Accessibility features
 */
const GlossaryModal = ({ term, isOpen, onClose }) => {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Handle keyboard navigation and focus management
  useEffect(() => {
    if (isOpen) {
      // Focus the close button when modal opens
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);

      // Add keyboard event listener
      const handleKeyDown = (e) => handleModalKeyboard(e, onClose);
      document.addEventListener('keydown', handleKeyDown);

      // Prevent body scroll
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  // Don't render if not open
  if (!isOpen || !term) return null;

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
    <>
      {/* Modal Backdrop */}
      <div 
        className="modal-backdrop animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div 
        ref={modalRef}
        className="modal-content animate-scale-in flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        {/* Modal Header */}
        <header className="flex-shrink-0 flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            {term.icon && (
              <span className="text-3xl" aria-hidden="true">
                {term.icon}
              </span>
            )}
            <div>
              <h1 
                id="modal-title" 
                className="text-2xl font-bold text-white mb-2"
              >
                {term.title}
              </h1>
              <span className={`category-badge ${getCategoryClass(term.category)}`}>
                {term.category}
              </span>
            </div>
          </div>
          
          {/* Close Button */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Modal Body */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Full Definition */}
          <section>
            <h2 className="text-lg font-semibold text-white/90 mb-3">
              Definition
            </h2>
            <p 
              id="modal-description"
              className="text-white/80 leading-relaxed text-base"
            >
              {term.fullDefinition}
            </p>
          </section>

          {/* Code Example */}
          {term.example && (
            <section>
              <h2 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                <span className="text-brand-400">💻</span>
                Code Example
              </h2>
              <div className="code-block">
                <pre className="whitespace-pre-wrap text-sm">
                  <code>{term.example}</code>
                </pre>
              </div>
              
              {/* Copy Code Button */}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(term.example);
                  // You could add a toast notification here
                }}
                className="mt-3 btn-ghost text-sm"
                aria-label="Copy code example"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Code
              </button>
            </section>
          )}

          {/* Key Points (if available) */}
          {term.keyPoints && (
            <section>
              <h2 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                <span className="text-accent-400">🎯</span>
                Key Points
              </h2>
              <ul className="space-y-2">
                {term.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-white/80">
                    <span className="text-brand-400 mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Terms (if available) */}
          {term.relatedTerms && (
            <section>
              <h2 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                <span className="text-purple-400">🔗</span>
                Related Terms
              </h2>
              <div className="flex flex-wrap gap-2">
                {term.relatedTerms.map((relatedTerm, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm border border-white/20"
                  >
                    {relatedTerm}
                  </span>
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Modal Footer */}
        <footer className="flex-shrink-0 p-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center">
          {/* Learn More Link */}
          {term.learnMoreUrl && (
            <a
              href={term.learnMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <span>Learn More</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                // Share functionality (could open share dialog)
                if (navigator.share) {
                  navigator.share({
                    title: `Frontend Glossary: ${term.title}`,
                    text: term.shortDefinition,
                    url: window.location.href
                  });
                }
              }}
              className="btn-secondary flex items-center gap-2 flex-1 sm:flex-none justify-center"
              aria-label="Share this term"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              Share
            </button>
            
            <button
              onClick={onClose}
              className="btn-ghost flex-1 sm:flex-none"
            >
              Close
            </button>
          </div>
        </footer>
      </div>
    </>
  );
};

export default GlossaryModal;
