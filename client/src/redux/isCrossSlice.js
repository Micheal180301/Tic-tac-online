import { createSlice } from '@reduxjs/toolkit';

const initialState = null;

const isCrossSlice = createSlice({
  name: 'isCross',
  initialState,
  reducers: {
    setIsCross: (state, action) => {
      return action.payload;
    },
  },
});

export const { setIsCross } = isCrossSlice.actions;

export const selectIsCross = (state) => state.isCross;

export default isCrossSlice.reducer;
