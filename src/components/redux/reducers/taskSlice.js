import { createSlice } from "@reduxjs/toolkit";

// --- Helpers ---
const loadTasksFromStorage = () => {
    try {
        const stored = JSON.parse(localStorage.getItem("tasks"));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
};

const saveTasksToStorage = (tasks) => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

// --- Initial State ---
const initialState = {
    tasks: loadTasksFromStorage(),
    filter: "all", // 'all' | 'active' | 'completed'
};

// --- Slice ---
const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        // Add a new task
        addTask: (state, action) => {
            const text = action.payload.trim();
            if (!text) return;

            const newTask = {
                id: Date.now(),
                text,
                completed: false,
                rotation: `${Math.random() * 6 - 3}deg`, // keep your sticky note effect
            };

            state.tasks.push(newTask);
            saveTasksToStorage(state.tasks);
        },

        // Toggle task completion
        toggleTask: (state, action) => {
            const id = action.payload;
            const task = state.tasks.find((t) => t.id === id);
            if (task) task.completed = !task.completed;
            saveTasksToStorage(state.tasks);
        },

        // Delete a task
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter((t) => t.id !== action.payload);
            saveTasksToStorage(state.tasks);
        },

        // Clear completed
        clearCompleted: (state) => {
            state.tasks = state.tasks.filter((t) => !t.completed);
            saveTasksToStorage(state.tasks);
        },

        // Set filter
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
    },
});

// --- Exports ---
export const { addTask, toggleTask, deleteTask, clearCompleted, setFilter } =
    taskSlice.actions;
export default taskSlice.reducer;

// --- Selectors ---
export const selectTasks = (state) => state.tasks.tasks;
export const selectFilter = (state) => state.tasks.filter;

// Filtered tasks selector
export const selectFilteredTasks = (state) => {
    const { tasks, filter } = state.tasks;
    switch (filter) {
        case "active":
            return tasks.filter((t) => !t.completed);
        case "completed":
            return tasks.filter((t) => t.completed);
        default:
            return tasks;
    }
};
