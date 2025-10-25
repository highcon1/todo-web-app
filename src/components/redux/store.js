import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./reducers/themeSlice";
import taskSlice from "./reducers/taskSlice";


const store = configureStore({
    reducer: {
        theme: themeSlice,
        tasks: taskSlice,
    },  
})

export default store;