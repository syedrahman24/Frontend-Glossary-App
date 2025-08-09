// Keyboard shortcuts and navigation utilities

/**
 * Set up global keyboard shortcuts for the application
 * @param {Object} callbacks - Object containing callback functions
 * @param {Function} callbacks.onSearchFocus - Called when '/' is pressed
 * @param {Function} callbacks.onEscapePress - Called when 'Escape' is pressed
 */
export const setupKeyboardShortcuts = (callbacks) => {
  const handleKeyDown = (event) => {
    // Focus search bar when '/' is pressed (and not in an input field)
    if (event.key === '/' && !isInputFocused()) {
      event.preventDefault();
      callbacks.onSearchFocus?.();
    }
    
    // Close modal/clear search when 'Escape' is pressed
    if (event.key === 'Escape') {
      event.preventDefault();
      callbacks.onEscapePress?.();
    }
    
    // Optional: Add more shortcuts
    if (event.key === '?' && event.shiftKey && !isInputFocused()) {
      event.preventDefault();
      // Could show help modal or shortcuts guide
      console.log('Keyboard shortcuts help');
    }
  };

  // Add event listener
  document.addEventListener('keydown', handleKeyDown);
  
  // Return cleanup function
  return () => {
    document.removeEventListener('keydown', handleKeyDown);
  };
};

/**
 * Check if an input field is currently focused
 * @returns {boolean}
 */
const isInputFocused = () => {
  const activeElement = document.activeElement;
  const inputTypes = ['input', 'textarea', 'select'];
  return inputTypes.includes(activeElement?.tagName?.toLowerCase()) ||
         activeElement?.contentEditable === 'true';
};

/**
 * Focus an element with optional smooth scroll
 * @param {string} selector - CSS selector for the element to focus
 * @param {boolean} scroll - Whether to scroll to the element
 */
export const focusElement = (selector, scroll = true) => {
  const element = document.querySelector(selector);
  if (element) {
    element.focus();
    if (scroll) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  }
};

/**
 * Handle modal keyboard navigation
 * @param {KeyboardEvent} event - The keyboard event
 * @param {Function} onClose - Function to call when closing modal
 */
export const handleModalKeyboard = (event, onClose) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    onClose();
  }
  
  // Trap focus within modal
  if (event.key === 'Tab') {
    trapFocus(event);
  }
};

/**
 * Trap focus within a modal or dialog
 * @param {KeyboardEvent} event - The tab key event
 */
const trapFocus = (event) => {
  const modal = event.target.closest('[role="dialog"], .modal');
  if (!modal) return;
  
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  
  if (event.shiftKey) {
    // Shift + Tab
    if (document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    }
  } else {
    // Tab
    if (document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
};
