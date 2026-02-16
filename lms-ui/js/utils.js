/**
 * UI Alert System Module  
 * Shared utility for all pages
 * Handles dynamic alert creation, display, and auto-hide functionality
 * Task 10: Alert & Notification System
 */

const UIAlert = (() => {
    const ALERT_TIMEOUT = 4000; // 4 seconds

    /**
     * Create and display an alert
     * @param {string} type - 'success', 'error', 'warning', 'info'
     * @param {string} title - Alert title
     * @param {string} message - Alert message
     * @param {number} timeout - Auto-hide timeout in ms (0 = no auto-hide)
     */
    const show = (type, title, message, timeout = ALERT_TIMEOUT) => {
        const container = getOrCreateAlertContainer();
        const alert = createAlertElement(type, title, message);
        
        container.appendChild(alert);

        // Auto-hide alert
        if (timeout > 0) {
            setTimeout(() => {
                removeAlert(alert);
            }, timeout);
        }

        return alert;
    };

    /**
     * Create alert DOM element
     * @param {string} type - Alert type
     * @param {string} title - Alert title
     * @param {string} message - Alert message
     * @returns {HTMLElement} - Alert element
     */
    const createAlertElement = (type, title, message) => {
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;

        // Alert icon based on type
        const iconMap = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };

        const icon = iconMap[type] || '•';

        alert.innerHTML = `
            <div class="alert-icon">${icon}</div>
            <div class="alert-content">
                <div class="alert-title">${title}</div>
                <div class="alert-message">${message}</div>
            </div>
        `;

        return alert;
    };

    /**
     * Get or create alert container
     * @returns {HTMLElement} - Alert container
     */
    const getOrCreateAlertContainer = () => {
        let container = document.getElementById('alertContainer');
        
        if (!container) {
            container = document.createElement('div');
            container.id = 'alertContainer';
            container.className = 'alert-container';
            document.body.appendChild(container);
        }

        return container;
    };

    /**
     * Remove alert with animation
     * @param {HTMLElement} alert - Alert element to remove
     */
    const removeAlert = (alert) => {
        alert.classList.add('removing');
        setTimeout(() => {
            alert.remove();
        }, 300);
    };

    /**
     * Clear all alerts
     */
    const clearAll = () => {
        const container = document.getElementById('alertContainer');
        if (container) {
            container.innerHTML = '';
        }
    };

    // Public API
    return {
        show,
        clearAll,
        remove: removeAlert
    };
})();
