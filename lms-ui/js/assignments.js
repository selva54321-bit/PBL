/**
 * Assignments Module  
 * Handles assignment display, status management, and submission
 * Task 5: Assignment Status Management
 * Task 6: Assignment Submission Simulation
 */

const AssignmentsManager = (() => {
    // Assignment data stored in JavaScript array
    const assignmentsData = [
        {
            id: 1,
            title: 'Web Development Project',
            course: 'CS 301',
            description: 'Build a responsive website',
            dueDate: '2026-02-23',
            status: 'pending',
            submitted: false
        },
        {
            id: 2,
            title: 'Database Design',
            course: 'CS 302',
            description: 'Design a relational database',
            dueDate: '2026-02-20',
            status: 'submitted',
            submitted: true
        },
        {
            id: 3,
            title: 'Algorithm Analysis',
            course: 'CS 303',
            description: 'Analyze time complexity',
            dueDate: '2026-02-18',
            status: 'late',
            submitted: true
        },
        {
            id: 4,
            title: 'API Development',
            course: 'CS 301',
            description: 'Create REST API',
            dueDate: '2026-02-25',
            status: 'pending',
            submitted: false
        },
        {
            id: 5,
            title: 'System Design Document',
            course: 'CS 304',
            description: 'Document system architecture',
            dueDate: '2026-03-01',
            status: 'pending',
            submitted: false
        }
    ];

    /**
     * Initialize assignments page
     */
    const initialize = () => {
        renderAssignments('all');
        setupFilterButtons();
    };

    /**
     * Setup filter button event listeners
     */
    const setupFilterButtons = () => {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Render filtered assignments
                const filter = btn.getAttribute('data-filter');
                renderAssignments(filter);
            });
        });
    };

    /**
     * Render assignments list with optional filter
     * Task 5: Assignment Status Management
     * Uses conditional statements for status rendering
     * @param {string} filter - Filter type: 'all', 'pending', 'submitted', 'late'
     */
    const renderAssignments = (filter = 'all') => {
        const container = document.getElementById('assignmentsContainer');
        if (!container) return;

        container.innerHTML = '';

        // Filter assignments based on status
        const filtered = filter === 'all' 
            ? assignmentsData 
            : assignmentsData.filter(a => a.status === filter);

        if (filtered.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-secondary);">No assignments found</p>';
            return;
        }

        // Loop through assignments and create cards
        filtered.forEach(assignment => {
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
        card.id = `assignment-${assignment.id}`;

        // Conditionally render status styling
        const statusClass = `status-${assignment.status}`;

        const daysUntilDue = getDaysUntilDue(assignment.dueDate);
        const dueText = daysUntilDue < 0 
            ? `Overdue by ${Math.abs(daysUntilDue)} day(s)`
            : `Due in ${daysUntilDue} day(s)`;

        card.innerHTML = `
            <div class="assignment-info">
                <div class="assignment-title">${assignment.title}</div>
                <div class="assignment-course">${assignment.course}</div>
                <div class="assignment-meta">
                    <span>📅 ${formatDate(assignment.dueDate)}</span>
                    <span style="color: ${getDueColor(assignment.dueDate)};">${dueText}</span>
                </div>
            </div>
            <div>
                <div class="assignment-status ${statusClass}" id="status-${assignment.id}">
                    ${getStatusText(assignment.status)}
                </div>
                ${assignment.status === 'pending' ? `
                    <button class="btn btn-primary" style="margin-top: 1rem;" onclick="AssignmentsManager.submitAssignment(${assignment.id})">
                        Submit
                    </button>
                ` : ''}
            </div>
        `;

        return card;
    };

    /**
     * Get text representation of status
     * Task 5: Conditional rendering based on status
     * @param {string} status - Assignment status
     * @returns {string} - Status text
     */
    const getStatusText = (status) => {
        const statusMap = {
            'pending': 'Pending',
            'submitted': 'Submitted',
            'late': 'Late'
        };
        return statusMap[status] || 'Unknown';
    };

    /**
     * Get color for status
     * @param {string} dueDate - Due date string
     * @returns {string} - Color hex code
     */
    const getDueColor = (dueDate) => {
        const daysUntilDue = getDaysUntilDue(dueDate);
        if (daysUntilDue < 0) return '#ef4444'; // Red for overdue
        if (daysUntilDue <= 3) return '#f59e0b'; // Orange for soon
        return '#10b981'; // Green for later
    };

    /**
     * Calculate days until due date
     * Task 5: Date comparison (basic)
     * @param {string} dueDate - Due date in YYYY-MM-DD format
     * @returns {number} - Days until due
     */
    const getDaysUntilDue = (dueDate) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        due.setHours(0, 0, 0, 0);
        const diff = due - today;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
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

    /**
     * Submit assignment
     * Task 6: Assignment Submission Simulation
     * Changes status from Pending to Submitted
     * Disables submit button
     * Shows confirmation message
     * @param {number} assignmentId - Assignment ID
     */
    const submitAssignment = (assignmentId) => {
        const assignment = assignmentsData.find(a => a.id === assignmentId);
        if (!assignment) return;

        // Change status
        assignment.status = 'submitted';
        assignment.submitted = true;

        // Update UI
        const statusElement = document.getElementById(`status-${assignmentId}`);
        const cardElement = document.getElementById(`assignment-${assignmentId}`);
        const submitButton = cardElement.querySelector('button');

        // Task 6: Change status text and color
        if (statusElement) {
            statusElement.className = 'assignment-status status-submitted';
            statusElement.textContent = 'Submitted';
        }

        // Task 6: Disable submit button
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Submitted ✓';
        }

        // Task 6: Show confirmation message
        UIAlert.show('success', 'Assignment Submitted', `"${assignment.title}" has been submitted successfully!`);
    };

    /**
     * Get assignment by ID
     * @param {number} id - Assignment ID
     * @returns {Object|null} - Assignment data or null
     */
    const getAssignmentById = (id) => {
        return assignmentsData.find(a => a.id === id) || null;
    };

    // Public API
    return {
        init: initialize,
        submitAssignment,
        getAssignmentById,
        getAllAssignments: () => assignmentsData
    };
})();

// Initialize assignments page
document.addEventListener('DOMContentLoaded', () => {
    AssignmentsManager.init();
});
