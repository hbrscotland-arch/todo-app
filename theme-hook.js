/**
 * Theme Hook for managing user theme preferences
 * Stores theme preference in localStorage for persistence
 * Supports 'light' and 'dark' themes with 'light' as default
 */

function useTheme() {
  const THEME_KEY = 'todo-app-theme';
  const LIGHT_THEME = 'light';
  const DARK_THEME = 'dark';
  
  /**
   * Get current theme from localStorage or return default
   * @returns {string} Current theme ('light' or 'dark')
   */
  function getCurrentTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    return savedTheme && (savedTheme === LIGHT_THEME || savedTheme === DARK_THEME) 
      ? savedTheme 
      : LIGHT_THEME;
  }
  
  /**
   * Set theme and save to localStorage
   * @param {string} theme - Theme to set ('light' or 'dark')
   * @returns {boolean} Success status
   */
  function setTheme(theme) {
    if (theme !== LIGHT_THEME && theme !== DARK_THEME) {
      console.warn(`Invalid theme: ${theme}. Must be '${LIGHT_THEME}' or '${DARK_THEME}'`);
      return false;
    }
    
    try {
      localStorage.setItem(THEME_KEY, theme);
      return true;
    } catch (error) {
      console.error('Failed to save theme to localStorage:', error);
      return false;
    }
  }
  
  /**
   * Toggle between light and dark themes
   * @returns {string} New theme after toggle
   */
  function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME;
    setTheme(newTheme);
    return newTheme;
  }
  
  /**
   * Check if current theme is dark
   * @returns {boolean} True if dark theme is active
   */
  function isDarkTheme() {
    return getCurrentTheme() === DARK_THEME;
  }
  
  /**
   * Check if current theme is light
   * @returns {boolean} True if light theme is active
   */
  function isLightTheme() {
    return getCurrentTheme() === LIGHT_THEME;
  }
  
  /**
   * Apply theme classes to document body
   * @param {string} theme - Optional theme to apply, uses current if not provided
   */
  function applyTheme(theme = null) {
    const targetTheme = theme || getCurrentTheme();
    const body = document.body;
    
    // Remove existing theme classes
    body.classList.remove('light-theme', 'dark-theme');
    
    // Add new theme class
    body.classList.add(`${targetTheme}-theme`);
  }
  
  /**
   * Initialize theme on page load
   * Applies saved theme preference
   */
  function initializeTheme() {
    applyTheme();
  }
  
  // Return hook interface
  return {
    getCurrentTheme,
    setTheme,
    toggleTheme,
    isDarkTheme,
    isLightTheme,
    applyTheme,
    initializeTheme,
    THEMES: {
      LIGHT: LIGHT_THEME,
      DARK: DARK_THEME
    }
  };
}

// Example usage:
// const theme = useTheme();
// theme.initializeTheme(); // Apply saved theme on page load
// theme.toggleTheme(); // Toggle between themes
// const currentTheme = theme.getCurrentTheme(); // Get current theme
// theme.setTheme('dark'); // Set specific theme