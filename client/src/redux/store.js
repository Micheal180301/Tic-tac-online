import { configureStore } from '@reduxjs/toolkit';
import isCrossReducer from './isCrossSlice';
import currentPlayerReducer from './currentPlayerSlice';

const store = configureStore({
  reducer: {
    isCross: isCrossReducer,
    currentPlayer: currentPlayerReducer,
  },
});

export default store;
