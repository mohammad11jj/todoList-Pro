Professional Todo list app

This is a professional Todo List web application that allows users to create, manage, and organize their tasks with various filtering options, dark mode support, and customizable themes.

## Live Demo : 
https://todo-list-eqk7iko15-mohammad-jalalis-projects.vercel.app/

Technologies Used HTML5: For the structure of the application

CSS3: For styling and responsive design

JavaScript (ES6+): For all interactive functionality

LocalStorage: For persisting user preferences (dark mode, theme color)

Font Awesome: For icons used throughout the application

Google Fonts: For typography

Key Features Task Management:

Add new todos with title, description, category, and difficulty level

Mark todos as complete/incomplete

Edit existing todos

Delete todos

Filtering System:

Filter by category (Work, Study, Shopping, etc.)

Filter by completion status (All/Completed/Uncompleted)

Filter by difficulty level (1-5 stars)

UI/UX Features:

Dark/Light mode toggle (persisted in localStorage)

Customizable primary color theme (persisted in localStorage)

Responsive design with hamburger menu for mobile

Modal dialog for adding/editing todos

Current date display

Visual Indicators:

Difficulty level shown with star ratings

Completed tasks are visually distinguished

Category counts displayed in sidebar

Challenges Faced During Development State Management:

Managing the todo list array and ensuring proper filtering across multiple criteria (category, completion status, difficulty)

Keeping the UI in sync with the data model

Filtering Logic:

Implementing the complex filtering system that combines multiple filter conditions

Ensuring filters work together without conflicts

UI Interactions:

Creating a responsive sidebar with hamburger menu

Implementing the modal dialog with proper event handling

Managing click events outside modal/sidebar to close them

Persistence:

Implementing localStorage for user preferences (theme color, dark mode)

Deciding what data to persist and how to handle initialization

Accessibility:

Ensuring keyboard navigation (Escape to close modal)

Proper labeling and semantic HTML

Performance:

Efficient DOM updates when filtering or modifying todos

Minimizing re-renders of the todo list

Cross-browser Compatibility:

Ensuring consistent behavior across different browsers

Handling vendor prefixes for CSS features

How to Use Click the "+" button to add a new todo

Fill in the form with task details and click "Add"

Use the sidebar to filter by category

Use the dropdown filter to filter by status or difficulty

Toggle dark mode using the switch in the header

Change the primary color theme by clicking the color circles

The application maintains your preferences (theme color, dark mode) between sessions using localStorage.

Future Improvements Add due dates and deadlines for tasks

Implement drag-and-drop reordering of todos

Add task prioritization system

Implement data persistence for todos (currently only in memory)

Add user accounts and cloud synchronization

Implement search functionality

Add animations for better user experience
