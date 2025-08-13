// src/store/slices/searchHistorySlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  history: [],
  maxItems: 10,
};

export const searchHistorySlice = createSlice({
  name: 'searchHistory',
  initialState,
  reducers: {
    addToHistory: (state, action) => {
      const existingIndex = state.history.findIndex(
        item => item.toLowerCase() === action.payload.toLowerCase()
      );
      
      if (existingIndex >= 0) {
        state.history.splice(existingIndex, 1);
      }
      
      state.history.unshift(action.payload);
      
      if (state.history.length > state.maxItems) {
        state.history.pop();
      }
    },
    clearHistory: (state) => {
      state.history = [];
    },
  },
});

export const { addToHistory, clearHistory } = searchHistorySlice.actions;
export default searchHistorySlice.reducer;