import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunks for API operations
export const fetchComments = createAsyncThunk(
  'comments/fetchComments',
  async (postId) => {
    const response = await fetch(`https://dummyjson.com/posts/${postId}/comments`);
    return await response.json();
  }
);

export const addComment = createAsyncThunk(
  'comments/addComment',
  async ({ postId, body }) => {
    const response = await fetch('https://dummyjson.com/comments/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        body,
        postId,
        userId: 99,
      }),
    });
    return await response.json();
  }
);

export const updateComment = createAsyncThunk(
  'comments/updateComment',
  async ({ commentId, body }) => {
    const response = await fetch(`https://dummyjson.com/comments/${commentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body }),
    });
    return await response.json();
  }
);

export const deleteComment = createAsyncThunk(
  'comments/deleteComment',
  async (commentId) => {
    const response = await fetch(`https://dummyjson.com/comments/${commentId}`, {
      method: 'DELETE',
    });
    return await response.json();
  }
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    comments: [],
    status: 'idle',
    error: null,
    editingCommentId: null,
  },
  reducers: {
    setEditingComment: (state, action) => {
      state.editingCommentId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.comments = action.payload.comments;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addComment.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.comments.push(action.payload);
      })
      .addCase(updateComment.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateComment.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.comments.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.comments[index] = action.payload;
        }
        state.editingCommentId = null;
      })
      .addCase(deleteComment.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.comments = state.comments.filter(c => c.id !== action.payload.id);
      });
  },
});

export const { setEditingComment } = commentsSlice.actions;
export default commentsSlice.reducer;