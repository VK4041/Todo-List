# Todo List

A feature-rich todo list application showcasing JavaScript OOP concepts, ES6 modules, and webpack bundling. Organize your tasks with projects, add detailed todos with checklists, and track your progress efficiently.

![License](https://img.shields.io/badge/license-ISC-blue)

Live Preview: https://vk4041.github.io/Todo-List/

## Features

- 📁 **Project Management**: Create, rename, and delete projects to organize your todos
- ✅ **Todo Items**: Add todos with name, description, due date, and priority (1-10)
- 📋 **Checklists**: Break down todos into smaller tasks with interactive checkboxes
- 💾 **Persistent Storage**: All data is saved to localStorage automatically
- 🎨 **Clean UI**: Intuitive interface with modal dialogs and accordion-style todos
- 🔄 **Dynamic Sorting**: Todos are automatically sorted by priority
- 📅 **Date Formatting**: Readable date displays using date-fns

## Tech Stack

- **JavaScript (ES6+)**: Object-oriented programming with factory functions
- **Webpack**: Module bundling and development server
- **date-fns**: Date formatting library
- **HTML/CSS**: Responsive and modern UI design
- **localStorage**: Client-side data persistence

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/VK4041/Todo-List.git
cd Todo-List
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:8080`

### Building for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` folder.

## Project Structure

```
Todo-List/
├── src/
│   ├── index.js           # Entry point
│   ├── display.js         # UI rendering and DOM manipulation
│   ├── controller.js      # Business logic and state management
│   ├── project.js         # Project factory function
│   ├── projects.js        # Projects collection factory
│   ├── todo.js            # Todo factory function
│   ├── storage.js         # localStorage operations
│   ├── header.js          # Header component
│   ├── footer.js          # Footer component
│   ├── styles.css         # Application styles
│   └── template.html      # HTML template
├── dist/                  # Build output (generated)
├── webpack.config.js      # Webpack configuration
└── package.json           # Project dependencies
```

## Usage

### Creating a Project

1. Click the **"New Project"** button
2. Enter a project name
3. Click **"Add Project"**

### Adding a Todo

1. Click **"New Todo"** within a project
2. Fill in the todo details:
   - **Name** (required)
   - **Description**
   - **Due Date** (required)
   - **Priority** (1-10, use slider)
3. Click **"Add todo"**

### Managing Checklists

1. Open a todo by clicking on it
2. Add checklist items in the input field
3. Click **"Add"** to add the item
4. Check/uncheck items as you complete them

### Editing & Deleting

- **Rename Project**: Click the "Rename" button on any project
- **Edit Todo**: Click the "Edit" button on any todo
- **Delete**: Click the "X" button on projects or todos (confirmation required)

### Clearing All Data

Click the **"Reset Memory"** button to clear all saved data from localStorage.

## Architecture

The application follows a modular architecture with clear separation of concerns:

- **Factory Functions**: Used for creating Project, Todo, and Projects objects (OOP pattern without classes)
- **MVC Pattern**: Controller manages business logic, Display handles UI, Storage manages persistence
- **Event-Driven**: User interactions trigger events that update both state and UI
- **Module System**: ES6 modules for clean code organization

## Key Features

### Priority-Based Sorting
Todos are automatically sorted by priority (high to low) whenever displayed, ensuring important tasks are always visible.

### Persistent Storage
All projects and todos are serialized to JSON and stored in localStorage. Data is automatically loaded when the app starts.

### Modal Dialogs
Native HTML `<dialog>` elements provide a modern, accessible modal experience for all user interactions.

### Checklist System
Each todo can have an unlimited number of checklist items, each with its own checked/unchecked state.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Requires localStorage support.

## License

This project is licensed under the ISC License.

## Author

Made by Varun Kumar

## Acknowledgments

- [The Odin Project](https://www.theodinproject.com/) for project inspiration
- [date-fns](https://date-fns.org/) for date formatting utilities
- [Webpack](https://webpack.js.org/) for module bundling
