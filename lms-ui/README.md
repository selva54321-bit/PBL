# University LMS - Learning Management System

## Project Overview
A fully functional, client-side Learning Management System (LMS) built with vanilla JavaScript (ES6+), HTML5, and CSS3. No frameworks, libraries, or backend required.

## Features Implemented

### ✅ Task 1: Login Validation (Client-Side)
- Username and password validation
- Error message display for empty fields
- Minimum length validation (3 chars for username, 6 for password)
- Successful login redirects to dashboard
- User data persisted in localStorage

### ✅ Task 2: Sidebar Toggle (Responsive UI)
- Mobile-friendly hamburger menu
- Sidebar shows/hides with menu button
- Auto-closes on navigation
- Responsive behavior on screens ≤ 768px

### ✅ Task 3: Dynamic Dashboard Cards
- Four statistics cards with emoji icons:
  - Total Courses (5)
  - Assignments Due (3)
  - Attendance Percentage (92%)
  - Current GPA (3.75)
- Recent assignments section
- All content dynamically created with JavaScript arrays/objects

### ✅ Task 4: Course List Rendering
- 5 sample courses stored in JavaScript array
- Dynamic course card generation
- Cards display: course code, name, instructor, credits, and progress
- Active/Completed status labels with conditional styling
- Click navigation to course detail page

### ✅ Task 5: Assignment Status Management
- 5 sample assignments with different statuses
- Dynamic status rendering (Pending, Submitted, Late)
- Color-coded status badges
- Date comparison logic for due date calculations
- Filter buttons (All, Pending, Submitted, Late)

### ✅ Task 6: Assignment Submission Simulation
- "Submit" button for pending assignments
- Changes status from Pending → Submitted
- Button becomes disabled after submission
- Success notification shows confirmation message
- Status updates dynamically in UI

### ✅ Task 7: Profile Page Edit Mode
- View mode showing profile information
- "Edit Profile" button toggles edit mode
- Input fields for: Full Name, Email, Department, Year
- Save button persists changes to localStorage
- Cancel button reverts without saving
- Form validation with error messages

### ✅ Task 8: Theme Switcher (Light / Dark Mode)
- Toggle button in header (🌙/☀️)
- Light and dark themes with smooth transitions
- Theme persisted in localStorage
- Auto-restores on page reload
- System preference detection as fallback

### ✅ Task 9: Navigation Active State
- Highlights current page in sidebar
- Updates automatically based on current URL
- Active page gets visual indicator (highlight + left border)
- Works across all pages (Dashboard, Courses, Assignments, Profile)

### ✅ Task 10: Alert & Notification System
- Dynamic alert creation and display
- Four alert types: success, error, warning, info
- Auto-hides after 4 seconds
- Smooth slide-in/slide-out animations
- Used for: login success, assignment submission, profile updates

## Project Structure

```
lms-ui/
├── index.html                 # Login page
├── dashboard.html             # Dashboard (main page)
├── courses.html               # Courses listing
├── course-detail.html         # Course details
├── assignments.html           # Assignments management
├── profile.html               # User profile
│
├── css/
│   ├── main.css              # Global styles & theme variables
│   ├── layout.css            # Header, sidebar, main layout
│   └── components.css        # Cards, alerts, forms components
│
├── js/
│   ├── theme.js              # Theme toggler (localStorage)
│   ├── auth.js               # Login, navigation, sidebar toggle
│   ├── utils.js              # UI Alert system
│   ├── dashboard.js          # Dashboard statistics & assignments
│   ├── courses.js            # Course list & detail
│   ├── assignments.js        # Assignment management & submission
│   └── profile.js            # Profile edit mode
│
└── images/                    # Image assets (placeholder)
```

## Technical Implementation

### JavaScript Features Used
- **ES6 Syntax**: let, const, arrow functions, template literals
- **Events**: click, submit, change, load
- **DOM Manipulation**: createElement, querySelector, classList, innerHTML
- **Arrays & Objects**: Used throughout for data storage
- **Loops**: forEach loops for rendering lists
- **Conditional Logic**: if/else for validation and status rendering
- **localStorage**: Theme persistence, user data, profile data
- **Modular Code**: IIFE (Immediately Invoked Function Expressions) for encapsulation

### CSS Features
- CSS Custom Properties (variables) for theming
- CSS Grid for responsive layouts
- CSS Flexbox for component alignment
- Media queries for mobile responsiveness
- Smooth transitions and animations
- Dark mode support with class toggling

### Data Storage
- **localStorage**: Theme preference, user login, profile data
- **JavaScript Objects/Arrays**: Course data, assignments, user profiles
- **sessionStorage**: Selected course ID for navigation

## How to Use

### 1. Login
- Open `index.html`
- Username: any value (min 3 chars)
- Password: any value (min 6 chars)
- Example: username: "student", password: "password"

### 2. Dashboard
- View statistics and recent assignments
- Navigate to other pages using sidebar menu

### 3. Courses
- Browse all registered courses
- Click on a course card to view details
- See progress bars and course information

### 4. Assignments
- View all assignments with status indicators
- Filter by status (All, Pending, Submitted, Late)
- Submit pending assignments
- See confirmation messages

### 5. Profile
- View current profile information
- Click "Edit Profile" to modify details
- Save changes or cancel edits
- Changes are persisted in localStorage

### 6. Theme
- Click the theme toggle (🌙/☀️) in header
- Dark mode activates immediately
- Theme persists across sessions

### 7. Logout
- Click "Logout" in sidebar
- Returns to login page
- Session cleared

## Browser Compatibility
- Chrome/Edge 60+
- Firefox 55+
- Safari 11+
- Modern mobile browsers

## Key Technical Accomplishments

✅ **No Inline JavaScript** - All code in external `.js` files
✅ **No Frameworks** - Pure vanilla JavaScript (ES6+)
✅ **Modular Architecture** - Separate modules for each feature
✅ **Responsive Design** - Works on desktop, tablet, mobile
✅ **Data Persistence** - localStorage for theme, login, profile
✅ **Client-Side Only** - No backend or database required
✅ **Professional Code** - Comments, meaningful names, clean structure
✅ **Dynamic UI** - All content created with JavaScript
✅ **Accessible** - Proper semantic HTML, keyboard navigation
✅ **Smooth Animations** - CSS transitions for better UX

## Testing Checklist

- [ ] Login validation works
- [ ] Dashboard displays correctly
- [ ] Sidebar toggles on mobile
- [ ] Courses display and navigate to detail
- [ ] Assignments filter and submit
- [ ] Profile edit mode works
- [ ] Theme toggle persists
- [ ] Alerts appear and auto-hide
- [ ] Navigation highlights active page
- [ ] Logout works
- [ ] All data persists in localStorage
- [ ] Responsive design on all screen sizes

## Notes

- All data is mock/static for demonstration
- localStorage is used for persistence (data cleared on browser cache clear)
- Dates are static in the demo (you can modify them in JS files)
- No API calls or backend server required
- Fully functional for learning/demonstration purposes

---

**Created**: February 2026  
**Type**: Educational Project - Frontend Only  
**Technology**: Vanilla JavaScript (ES6+), HTML5, CSS3
