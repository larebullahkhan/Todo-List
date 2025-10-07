import { configureStore } from '@reduxjs/toolkit'   // isse hmm aone store ko easily setup krr payenge

import todoReducer from "../features/todo/todoSlice.js";

 export const  store =configureStore({        // yeh jo configureStore yeh ek object lagee degaa 
    reducer:todoReducer,
 }); 

