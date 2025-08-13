
import searchHistoryReducer from './slices/searchHistorySlice';
import { postApi } from './postApi';
import { configureStore } from '@reduxjs/toolkit';
import commentsReducer from './slices/commentSlice';


export const store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
    searchHistory: searchHistoryReducer,
    comments: commentsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postApi.middleware),
});