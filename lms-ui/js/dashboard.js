/**
 * Dashboard Module
 * Handles dashboard statistics and recent assignments display
 * Task 3: Dynamic Dashboard Cards
 * Task 10: Alert & Notification System (integration)
 */

const Dashboard = (() => {
    // Dashboard statistics data
    const statsData = [
        {
            icon: '📚',
            label: 'Total Courses',
            value: 5,
            color: '#2563eb'
        },
        {
            icon: '✏️',
            label: 'Assignments Due',
            value: 3,
            color: '#f59e0b'
        },
        {
            icon: '📊',
            label: 'Attendance',
            value: '92%',
            color: '#10b981'
        },
        {
            icon: '⭐',
            label: 'Current GPA',
            value: '3.75',
            color: '#8b5cf6'
        }
    ];

    // Recent assignments data
    const recentAssignments = [
        {
            id: 1,
            title: 'Web Development Project',
            course: 'CS 301',
            dueDate: '2026-02-23',
            status: 'pending'
        },
        {
            id: 2,
            title: 'Database Design',
            course: 'CS 302',
            dueDate: '2026-02-20',
            status: 'submitted'
        },
        {
            id: 3,
            title: 'Algorithm Analysis',
            course: 'CS 303',
            dueDate: '2026-02-18',
            status: 'late'
        }
    ];

    /**
     * Initialize dashboard on page load
     */
    const initialize = () => {
        renderStatistics();
        renderRecentAssignments();
    };

    /**
     * Render statistics cards
     * Task 3: Dynamic Dashboard Cards
     * Uses arrays/objects and loops (forEach)
     */
    const renderStatistics = () => {
        const statsGrid = document.getElementById('statsGrid');
        if (!statsGrid) return;

        // Clear existing content
        statsGrid.innerHTML = '';

        // Loop through statistics data and create cards
        statsData.forEach(stat => {
            const card = createStatCard(stat);
            statsGrid.appendChild(card);
        });
    };

    /**
     * Create individual stat card
     * @param {Object} stat - Stat data
     * @returns {HTMLElement} - Stat card element
     */
    const createStatCard = (stat) => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.innerHTML = `
            <div class="stat-icon">${stat.icon}</div>
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        return card;
    };

    /**
     * Render recent assignments
     * Task 3: Dynamic Dashboard Cards (assignments section)
     */
    const renderRecentAssignments = () => {
        const container = document.getElementById('recentAssignments');
        if (!container) return;

        container.innerHTML = '';

        // Loop through assignments and create cards
        recentAssignments.forEach(assignment => {
            const card = createAssignmentCard(assignment);
            container.appendChild(card);
        });
    };

    /**
     * Create assignment card element
     * @param {Object} assignment - Assignment data
     * @returns {HTMLElement} - Assignment card element
     */
    const createAssignmentCard = (assignment) => {
        const card = document.createElement('div');
        card.className = 'assignment-card';

        // Determine status class
        const statusClass = `status-${assignment.status}`;

        card.innerHTML = `
            <div class="assignment-info">
                <div class="assignment-title">${assignment.title}</div>
                <div class="assignment-course">${assignment.course}</div>
                <div class="assignment-meta">
                    <span>Due: ${formatDate(assignment.dueDate)}</span>
                </div>
            </div>
            <div class="assignment-status ${statusClass}">
                ${assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
            </div>
        `;

        return card;
    };

    /**
     * Format date for display
     * @param {string} dateString - Date in YYYY-MM-DD format
     * @returns {string} - Formatted date
     */
    const formatDate = (dateString) => {
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    // Public API
    return {
        init: initialize
    };
})();

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    Dashboard.init();
});
