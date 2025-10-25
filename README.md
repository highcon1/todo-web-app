# React To-Do List Web App

A feature-rich and visually appealing To-Do list application built with React and Redux Toolkit. It allows users to manage their tasks efficiently with a clean, modern, and responsive interface that includes a dark mode theme and a fun "sticky note" style for tasks.

![Project Screenshot](placeholder.png) 
*(Suggestion: Replace `placeholder.png` with a screenshot or GIF of your application)*

## ✨ Features

- **Add Tasks**: Quickly add new tasks via an input field.
- **Mark as Complete**: Toggle the completion status of each task.
- **Delete Tasks**: Remove tasks you no longer need.
- **Filter Tasks**: View tasks by their status: `All`, `Active`, or `Completed`.
- **Clear Completed**: Remove all completed tasks with a single click.
- **Dark Mode**: Switch between a light and dark theme for comfortable viewing.
- **Global State Management**: Utilizes Redux Toolkit for a centralized and predictable state container.
- **Responsive Design**: A clean layout that works on various screen sizes.
- **Engaging UI**: Tasks are displayed with a slight rotation, mimicking real sticky notes.

## 🛠️ Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **Vite**: A modern, fast frontend build tool.
- **Redux Toolkit**: The official, opinionated, batteries-included toolset for efficient Redux development.
- **React-Redux**: Official React bindings for Redux.
- **CSS3**: For custom styling, animations, and responsive design.
- **Font Awesome**: For icons used throughout the application.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm (or Yarn) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/your-repo-name.git
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd react-todo-web-app
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```
    or if you use Yarn:
    ```sh
    yarn install
    ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```
    or with Yarn:
    ```sh
    yarn dev
    ```

5.  Open your browser and go to `http://localhost:5173` (or the address shown in your terminal).

## 📂 Project Structure

The project follows a standard React application structure.

```
src/
├── assets/
├── components/
│   ├── page/
│   │   └── HomePage.jsx      # Main page component that assembles all sections.
│   ├── redux/
│   │   └── reducers/
│   │       └── taskSlice.js  # Redux slice for managing task state.
│   ├── sections/
│   │   ├── ActionSection.jsx # Component for bulk actions like "Clear Completed".
│   │   ├── FilterSection.jsx # Component for filtering tasks.
│   │   ├── InputSection.jsx  # Component for adding new tasks.
│   │   └── ToDoSection.jsx   # Component for displaying the list of tasks.
│   └── ui/
│       └── Button.jsx        # Reusable button component.
├── App.jsx                   # Root component, handles theme logic.
└── main.jsx                  # Entry point of the application.
```

## 🧠 How It Works

### State Management with Redux Toolkit

The application's state is managed by Redux Toolkit. The `taskSlice` handles all logic related to tasks:

- **`addTask`**: Adds a new task to the state.
- **`toggleTask`**: Flips the `completed` status of a task.
- **`deleteTask`**: Removes a task from the state.
- **`setFilter`**: Sets the current filter (`all`, `active`, `completed`).
- **`clearCompleted`**: Removes all tasks where `completed` is `true`.

### Components

- **`InputSection`**: Captures user input and dispatches the `addTask` action.
- **`ToDoSection`**: Subscribes to the Redux store and displays the list of tasks based on the current filter. It dispatches `toggleTask` and `deleteTask` actions.
- **`FilterSection`**: Contains buttons that dispatch the `setFilter` action to change the task view.
- **`ActionSection`**: Provides a button to dispatch the `clearCompleted` action.
- **`App.jsx`**: Manages the dark mode theme by adding or removing a `dark-theme` class from the `<body>` element based on the theme state in Redux.

## 📄 License

This project is licensed under the MIT License - see the LICENSE.md file for details.