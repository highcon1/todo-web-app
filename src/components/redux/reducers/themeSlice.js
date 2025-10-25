import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    darkMode: JSON.parse(localStorage.getItem("darkTheme")) || false,
};


const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        //toggle logic is here
        toggleTheme: (state) => {
            state.darkMode = !state.darkMode;

            // Persist preference to localStorage
            localStorage.setItem("darkTheme", JSON.stringify(state.darkMode));

            // Update DOM class
            if (state.darkMode) {
                document.body.classList.add("dark-theme");
            } else {
                document.body.classList.remove("dark-theme");
            }
        },

        setTheme: (state, action) => {
            state.darkMode = action.payload;
            localStorage.setItem("darkTheme", JSON.stringify(state.darkMode));

            if (state.darkMode) {
                document.body.classList.add("dark-theme");
            } else {
                document.body.classList.remove("dark-theme");
            }
        },
    }
})

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;