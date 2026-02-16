/**
 * Theme Toggler Module
 * Handles light/dark theme switching and persistence using localStorage
 * Task 8: Theme Switcher (Light / Dark Mode)
 */

const ThemeManager = (() => {
    const THEME_KEY = 'lms-theme';
    const DARK_THEME = 'dark-theme';
    const LIGHT_THEME = 'light-theme';

    /**
     * Initialize theme on page load
     * Restore theme from localStorage or use system preference
     */
    const initializeTheme = () => {
        const savedTheme = localStorage.getItem(THEME_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            applyTheme(savedTheme);
        } else if (prefersDark) {
            applyTheme(DARK_THEME);
        } else {
            applyTheme(LIGHT_THEME);
        }

        setupThemeToggle();
    };

    /**
     * Apply theme to the document
     * @param {string} theme - 'dark-theme' or 'light-theme'
     */
    const applyTheme = (theme) => {
        document.body.classList.remove(DARK_THEME, LIGHT_THEME);
        document.body.classList.add(theme);
        localStorage.setItem(THEME_KEY, theme);
        updateThemeToggleIcon();
    };

    /**
     * Toggle between light and dark themes
     */
    const toggleTheme = () => {
        const currentTheme = document.body.classList.contains(DARK_THEME) 
            ? DARK_THEME 
            : LIGHT_THEME;
        const newTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
        applyTheme(newTheme);
    };

    /**
     * Update theme toggle button icon based on current theme
     */
    const updateThemeToggleIcon = () => {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const isDarkTheme = document.body.classList.contains(DARK_THEME);
            themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
        }
    };

    /**
     * Setup theme toggle button event listener
     */
    const setupThemeToggle = () => {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
    };

    // Public API
    return {
        init: initializeTheme,
        toggle: toggleTheme,
        apply: applyTheme
    };
})();

// Auto-initialize theme when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
});
