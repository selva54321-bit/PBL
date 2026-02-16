/**
 * Courses Module
 * Handles course list rendering and course detail display
 * Task 4: Course List Rendering
 */

const CoursesManager = (() => {
    // Course data stored in JavaScript arrays
    const coursesData = [
        {
            id: 1,
            code: 'CS 301',
            name: 'Web Development',
            instructor: 'Dr. Smith',
            credits: 3,
            status: 'active',
            progress: 65,
            color: '#667eea'
        },
        {
            id: 2,
            code: 'CS 302',
            name: 'Database Management',
            instructor: 'Prof. Johnson',
            credits: 3,
            status: 'active',
            progress: 78,
            color: '#764ba2'
        },
        {
            id: 3,
            code: 'CS 303',
            name: 'Data Structures',
            instructor: 'Dr. Williams',
            credits: 4,
            status: 'active',
            progress: 82,
            color: '#f093fb'
        },
        {
            id: 4,
            code: 'CS 304',
            name: 'Operating Systems',
            instructor: 'Prof. Brown',
            credits: 3,
            status: 'active',
            progress: 55,
            color: '#4facfe'
        },
        {
            id: 5,
            code: 'CS 201',
            name: 'Programming Fundamentals',
            instructor: 'Dr. Davis',
            credits: 3,
            status: 'completed',
            progress: 100,
            color: '#43e97b'
        }
    ];

    /**
     * Initialize courses page or course list
     */
    const initialize = () => {
        const coursesGrid = document.getElementById('coursesGrid');
        
        if (coursesGrid) {
            renderCoursesList();
        }
    };

    /**
     * Render courses list
     * Task 4: Course List Rendering
     * Uses arrays and DOM creation (createElement)
     */
    const renderCoursesList = () => {
        const grid = document.getElementById('coursesGrid');
        if (!grid) return;

        grid.innerHTML = '';

        // Loop through courses and render each one
        coursesData.forEach(course => {
            const card = createCourseCard(course);
            grid.appendChild(card);
        });
    };

    /**
     * Create course card element
     * @param {Object} course - Course data
     * @returns {HTMLElement} - Course card element
     */
    const createCourseCard = (course) => {
        const card = document.createElement('a');
        card.href = '#';
        card.className = 'course-card';
        
        // Conditionally render status label
        const statusLabel = course.status === 'active' ? 'Active' : 'Completed';
        const statusClass = course.status === 'active' ? 'active' : 'completed';

        card.innerHTML = `
            <div class="course-header" style="background: linear-gradient(135deg, ${course.color} 0%, ${adjustColor(course.color, -20)} 100%);">
                <div class="course-code">${course.code}</div>
                <h3 class="course-name">${course.name}</h3>
            </div>
            <div class="course-body">
                <div class="course-meta">
                    <span>${course.instructor}</span>
                    <span>${course.credits} Credits</span>
                </div>
                <div style="background-color: rgba(0,0,0,0.1); border-radius: 4px; height: 6px; margin: 1rem 0;">
                    <div style="background-color: ${course.color}; width: ${course.progress}%; height: 100%; border-radius: 4px; transition: width 0.3s ease;"></div>
                </div>
                <span class="course-status ${statusClass}">${statusLabel}</span>
            </div>
        `;

        // Navigate to course detail on click
        card.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToCourseDetail(course.id);
        });

        return card;
    };

    /**
     * Adjust color brightness
     * @param {string} color - Hex color
     * @param {number} percent - Percentage to adjust
     * @returns {string} - Adjusted hex color
     */
    const adjustColor = (color, percent) => {
        const num = parseInt(color.replace('#',''), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return '#' + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 +
            (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255))
            .toString(16).slice(1);
    };

    /**
     * Navigate to course detail page
     * @param {number} courseId - Course ID
     */
    const navigateToCourseDetail = (courseId) => {
        sessionStorage.setItem('selectedCourseId', courseId);
        window.location.href = 'course-detail.html';
    };

    /**
     * Get course by ID
     * @param {number} id - Course ID
     * @returns {Object|null} - Course data or null
     */
    const getCourseById = (id) => {
        return coursesData.find(course => course.id === id) || null;
    };

    /**
     * Display course detail
     */
    const displayCourseDetail = () => {
        const detail = document.getElementById('courseDetail');
        if (!detail) return;

        const courseId = sessionStorage.getItem('selectedCourseId');
        const course = getCourseById(parseInt(courseId));

        if (!course) {
            detail.innerHTML = '<p>Course not found</p>';
            return;
        }

        detail.innerHTML = `
            <div class="course-detail">
                <h2>${course.name}</h2>
                <div class="course-info">
                    <div class="course-info-item">
                        <div class="course-info-label">Course Code</div>
                        <div class="course-info-value">${course.code}</div>
                    </div>
                    <div class="course-info-item">
                        <div class="course-info-label">Instructor</div>
                        <div class="course-info-value">${course.instructor}</div>
                    </div>
                    <div class="course-info-item">
                        <div class="course-info-label">Credits</div>
                        <div class="course-info-value">${course.credits}</div>
                    </div>
                    <div class="course-info-item">
                        <div class="course-info-label">Status</div>
                        <div class="course-info-value">
                            <span class="course-status ${course.status}">
                                ${course.status === 'active' ? 'Active' : 'Completed'}
                            </span>
                        </div>
                    </div>
                    <div class="course-info-item">
                        <div class="course-info-label">Progress</div>
                        <div class="course-info-value">${course.progress}%</div>
                    </div>
                </div>
                <div style="margin-top: 2rem; background-color: rgba(0,0,0,0.1); border-radius: 4px; height: 8px;">
                    <div style="background-color: ${course.color}; width: ${course.progress}%; height: 100%; border-radius: 4px; transition: width 0.3s ease;"></div>
                </div>
            </div>
        `;
    };

    // Public API
    return {
        init: initialize,
        getCourseById,
        displayDetail: displayCourseDetail
    };
})();

// Initialize courses when page loads
document.addEventListener('DOMContentLoaded', () => {
    CoursesManager.init();
    
    // If on course detail page, display course details
    if (window.location.pathname.includes('course-detail')) {
        CoursesManager.displayDetail();
    }
});
