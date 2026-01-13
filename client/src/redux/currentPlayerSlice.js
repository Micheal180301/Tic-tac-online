import { createSlice } from '@reduxjs/toolkit';

const initialState = null;

const currentPlayerSlice = createSlice({
  name: 'currentPlayer',
  initialState,
  reducers: {
    setCurrentPlayer: (state, action) => {
      return action.payload;
    },
  },
});

export const { setCurrentPlayer } = currentPlayerSlice.actions;

export const selectCurrentPlayer = (state) => state.currentPlayer;

export default currentPlayerSlice.reducer;
