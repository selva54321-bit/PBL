/**
 * Authentication and Navigation Module
 * Handles login validation, sidebar toggle, and navigation
 * Task 1: Login Validation (Client-Side)
 * Task 2: Sidebar Toggle (Responsive UI)
 * Task 9: Navigation Active State
 */

const AuthManager = (() => {
    const USER_KEY = 'lms-user';
    const DEFAULT_USER = {
        username: 'johndoe',
        email: 'john@university.edu'
    };

    /**
     * Validate login form
     * @param {string} username - Username input value
     * @param {string} password - Password input value
     * @returns {boolean} - True if both fields are filled
     */
    const validateLogin = (username, password) => {
        const errors = {
            username: '',
            password: ''
        };

        // Validate username
        if (!username || username.trim() === '') {
            errors.username = 'Username is required';
        } else if (username.length < 3) {
            errors.username = 'Username must be at least 3 characters';
        }

        // Validate password
        if (!password || password.trim() === '') {
            errors.password = 'Password is required';
        } else if (password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
        }

        displayValidationErrors(errors);
        return errors.username === '' && errors.password === '';
    };

    /**
     * Display validation error messages
     * @param {Object} errors - Error messages object
     */
    const displayValidationErrors = (errors) => {
        const usernameError = document.getElementById('usernameError');
        const passwordError = document.getElementById('passwordError');

        if (usernameError) {
            usernameError.textContent = errors.username;
        }
        if (passwordError) {
            passwordError.textContent = errors.password;
        }
    };

    /**
     * Handle login form submission
     * @param {Event} event - Form submit event
     */
    const handleLogin = (event) => {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (validateLogin(username, password)) {
            // Store user info in localStorage
            const user = { ...DEFAULT_USER, username };
            localStorage.setItem(USER_KEY, JSON.stringify(user));

            // Show success alert
            UIAlert.show('success', 'Login Successful', 'Welcome back! Redirecting to dashboard...');

            // Redirect to dashboard after 1.5 seconds
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }
    };

    /**
     * Initialize login page
     */
    const initializeLoginPage = () => {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }
    };

    /**
     * Logout user and redirect to login page
     */
    const logout = () => {
        localStorage.removeItem(USER_KEY);
        window.location.href = 'index.html';
    };

    /**
     * Get current user from localStorage
     * @returns {Object|null} - User object or null if not logged in
     */
    const getCurrentUser = () => {
        const userStr = localStorage.getItem(USER_KEY);
        return userStr ? JSON.parse(userStr) : null;
    };

    /**
     * Check if user is logged in
     * @returns {boolean} - True if user is logged in
     */
    const isLoggedIn = () => {
        return getCurrentUser() !== null;
    };

    /**
     * Setup navigation for authenticated pages
     */
    const initializeNavigation = () => {
        // Check if user is logged in on protected pages
        const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
        const protectedPages = ['dashboard.html', 'courses.html', 'assignments.html', 'profile.html', 'course-detail.html'];

        if (protectedPages.includes(currentPage) && !isLoggedIn()) {
            window.location.href = 'index.html';
            return;
        }

        // Setup logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        }

        // Display username in header
        const user = getCurrentUser();
        if (user) {
            const userName = document.getElementById('userName');
            if (userName) {
                userName.textContent = user.username || 'User';
            }
        }

        // Setup sidebar toggle
        setupSidebarToggle();

        // Setup active navigation state
        setupActiveNavigation();
    };

    /**
     * Setup sidebar toggle functionality for mobile
     * Task 2: Sidebar Toggle (Responsive UI)
     */
    const setupSidebarToggle = () => {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');

        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('hidden');
            });

            // Close sidebar when a nav item is clicked
            const navItems = sidebar.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        sidebar.classList.add('hidden');
                    }
                });
            });

            // Close sidebar when clicking outside on mobile
            document.addEventListener('click', (event) => {
                if (window.innerWidth <= 768) {
                    if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                        sidebar.classList.add('hidden');
                    }
                }
            });
        }
    };

    /**
     * Setup active navigation state based on current page
     * Task 9: Navigation Active State
     */
    const setupActiveNavigation = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
        const navItems = document.querySelectorAll('.nav-item[data-page]');

        navItems.forEach(item => {
            item.classList.remove('active');
            const page = item.getAttribute('data-page');
            
            // Determine which page we're on
            let currentPageName = 'dashboard';
            if (currentPage.includes('course')) {
                currentPageName = 'courses';
            } else if (currentPage.includes('assignment')) {
                currentPageName = 'assignments';
            } else if (currentPage.includes('profile')) {
                currentPageName = 'profile';
            }

            if (page === currentPageName) {
                item.classList.add('active');
            }
        });
    };

    // Public API
    return {
        validateLogin,
        handleLogin,
        logout,
        getCurrentUser,
        isLoggedIn,
        initializeLoginPage,
        initializeNavigation
    };
})();

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        AuthManager.initializeLoginPage();
    } else {
        AuthManager.initializeNavigation();
    }
});
