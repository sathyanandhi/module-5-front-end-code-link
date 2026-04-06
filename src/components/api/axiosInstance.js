import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './slice/Counterslice';

export const store=configureStore({
    devTools:true,
    reducer:{
    counter:counterReducer,
    }
})
