// src/services/api/postApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  tagTypes: ['Posts'],
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: ({ limit, skip }) => `posts?limit=${limit}&skip=${skip}`,
      providesTags: ['Posts'],
      serializeQueryArgs: ({ endpointName }) => endpointName,
      merge: (currentCache, newItems) => {
        if (newItems.skip === 0) {
          return newItems;
        }
        return {
          ...currentCache,
          posts: [...currentCache.posts, ...newItems.posts],
          skip: newItems.skip,
        };
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.skip !== previousArg?.skip;
      },
    }),
    searchPosts: builder.query({
      query: (query) => `posts/search?q=${query}`,
    }),
    getPostById: builder.query({
      query: (id) => `posts/${id}`,
      providesTags: (result) => [{ type: 'Posts', id: result?.id }],
    }),
    addPost: builder.mutation({
      query: (body) => ({
        url: 'posts/add',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Posts'],
      async onQueryStarted(post, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          postApi.util.updateQueryData('getPosts', { limit: 10, skip: 0 }, (draft) => {
            draft.posts.unshift({
              ...post,
              id: Math.random(),
              userId: 1,
              reactions: 0,
            });
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const { 
  useGetPostsQuery, 
  useSearchPostsQuery, 
  useGetPostByIdQuery, 
  useAddPostMutation 
} = postApi;