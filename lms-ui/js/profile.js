/**
 * Profile Module
 * Handles profile display and edit mode functionality
 * Task 7: Profile Page Edit Mode
 * Task 10: Alert & Notification System (integration)
 */

const ProfileManager = (() => {
    // User profile data
    let profileData = {
        username: 'John Doe',
        email: 'john@university.edu',
        studentId: 'STU-001234',
        department: 'Computer Science',
        year: '2nd Year'
    };

    /**
     * Initialize profile page
     */
    const initialize = () => {
        loadProfileData();
        setupEditModeToggle();
    };

    /**
     * Load profile data from localStorage if available
     */
    const loadProfileData = () => {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            profileData = JSON.parse(savedProfile);
        }
        displayViewMode();
    };

    /**
     * Display profile in view mode
     */
    const displayViewMode = () => {
        document.getElementById('viewUsername').textContent = profileData.username;
        document.getElementById('viewEmail').textContent = profileData.email;
        document.getElementById('viewStudentId').textContent = profileData.studentId;
        document.getElementById('viewDepartment').textContent = profileData.department;
        document.getElementById('viewYear').textContent = profileData.year;
    };

    /**
     * Setup edit/save mode toggle
     * Task 7: Add "Edit Profile" button
     * Enable input fields on click
     * Save changes and switch back to view mode
     */
    const setupEditModeToggle = () => {
        const editBtn = document.getElementById('editProfileBtn');
        const editForm = document.getElementById('editMode');
        const viewMode = document.getElementById('viewMode');
        const editSubmitBtn = editForm.querySelector('button[type="submit"]');
        const cancelBtn = document.getElementById('cancelEditBtn');

        // Edit button click handler
        if (editBtn) {
            editBtn.addEventListener('click', () => {
                enterEditMode();
            });
        }

        // Form submission
        if (editSubmitBtn) {
            editForm.addEventListener('submit', (e) => {
                e.preventDefault();
                saveProfileChanges();
            });
        }

        // Cancel button
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                exitEditMode();
            });
        }
    };

    /**
     * Enter edit mode
     * Task 7: Toggle edit/save mode
     */
    const enterEditMode = () => {
        const viewMode = document.getElementById('viewMode');
        const editMode = document.getElementById('editMode');
        const editBtn = document.getElementById('editProfileBtn');

        // Task 7: Enable input fields
        populateEditForm();
        viewMode.classList.add('hidden');
        editMode.classList.remove('hidden');
        editBtn.disabled = true;
    };

    /**
     * Exit edit mode (cancel)
     * Task 7: Switch back to view mode
     */
    const exitEditMode = () => {
        const viewMode = document.getElementById('viewMode');
        const editMode = document.getElementById('editMode');
        const editBtn = document.getElementById('editProfileBtn');

        viewMode.classList.remove('hidden');
        editMode.classList.add('hidden');
        editBtn.disabled = false;

        // Reset form
        editMode.reset();
    };

    /**
     * Populate edit form with current data
     */
    const populateEditForm = () => {
        document.getElementById('editUsername').value = profileData.username;
        document.getElementById('editEmail').value = profileData.email;
        document.getElementById('editDepartment').value = profileData.department;
        document.getElementById('editYear').value = profileData.year;
    };

    /**
     * Save profile changes
     * Task 7: DOM manipulation and state update
     */
    const saveProfileChanges = () => {
        // Get updated values from form
        const updatedData = {
            username: document.getElementById('editUsername').value,
            email: document.getElementById('editEmail').value,
            studentId: profileData.studentId, // Not editable in this demo
            department: document.getElementById('editDepartment').value,
            year: document.getElementById('editYear').value
        };

        // Validate data
        if (!validateProfileData(updatedData)) {
            return;
        }

        // Update profile data
        profileData = updatedData;

        // Save to localStorage
        localStorage.setItem('userProfile', JSON.stringify(profileData));

        // Update display
        displayViewMode();
        
        // Exit edit mode
        exitEditMode();

        // Show success message
        UIAlert.show('success', 'Profile Updated', 'Your profile has been updated successfully!');
    };

    /**
     * Validate profile data
     * @param {Object} data - Profile data to validate
     * @returns {boolean} - True if valid
     */
    const validateProfileData = (data) => {
        if (!data.username || data.username.trim() === '') {
            UIAlert.show('error', 'Validation Error', 'Full name is required');
            return false;
        }

        if (!data.email || data.email.trim() === '') {
            UIAlert.show('error', 'Validation Error', 'Email is required');
            return false;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            UIAlert.show('error', 'Validation Error', 'Please enter a valid email address');
            return false;
        }

        if (!data.department || data.department.trim() === '') {
            UIAlert.show('error', 'Validation Error', 'Department is required');
            return false;
        }

        if (!data.year) {
            UIAlert.show('error', 'Validation Error', 'Year is required');
            return false;
        }

        return true;
    };

    // Public API
    return {
        init: initialize,
        getProfileData: () => ({ ...profileData }),
        updateProfile: (data) => {
            profileData = { ...profileData, ...data };
            localStorage.setItem('userProfile', JSON.stringify(profileData));
            displayViewMode();
        }
    };
})();

// Initialize profile page
document.addEventListener('DOMContentLoaded', () => {
    ProfileManager.init();
});
