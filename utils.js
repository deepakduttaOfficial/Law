/**
 * Debounce function to delay executing a function until after wait milliseconds
 * have elapsed since the last time the debounced function was invoked.
 * @param {Function} func - The function to debounce.
 * @param {number} wait - The number of milliseconds to delay.
 * @param {boolean} [immediate=false] - If true, trigger the function on leading edge.
 * @returns {Function} - The debounced function.
 */
function debounce(func, wait, immediate = false) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };

    const callNow = immediate && !timeout;

    clearTimeout(timeout);

    timeout = setTimeout(later, wait);

    if (callNow) func(...args);
  };
}

// Export for CommonJS or ES modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = debounce;
} else if (typeof window !== 'undefined') {
  window.debounce = debounce;
}
