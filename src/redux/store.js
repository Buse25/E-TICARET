// store.js
import { configureStore } from '@reduxjs/toolkit';
import appReducer from './appSlice';
import counterReducer from './counterSlice'; // ✅ default export olduğu için süslü parantez yok

export const store = configureStore({
  reducer: {
    app: appReducer,
    product: counterReducer, // ✅ counterReducer olarak kullandık
  },
});
