import { createEntityAdapter, createReducer } from '@reduxjs/toolkit';
import type { Post } from '../../types';
import { addPost, deletePost, updatePost } from '../actions';
import { seedPosts } from '../seed';

export const postsAdapter = createEntityAdapter<Post>({
  sortComparer: (a, b) => b.createdAt - a.createdAt,
});

const initialState = postsAdapter.setAll(postsAdapter.getInitialState(), seedPosts);

export const postsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addPost, (state, action) => {
      postsAdapter.addOne(state, action.payload);
    })
    .addCase(updatePost, (state, action) => {
      const text = action.payload.text.trim();
      if (!text) return;
      postsAdapter.updateOne(state, {
        id: action.payload.id,
        changes: { text },
      });
    })
    .addCase(deletePost, (state, action) => {
      postsAdapter.removeOne(state, action.payload);
    });
});
