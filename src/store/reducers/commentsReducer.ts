import { createEntityAdapter, createReducer } from '@reduxjs/toolkit';
import type { Comment } from '../../types';
import { addComment, deleteComment, deletePost } from '../actions';

import { seedComments } from '../seed';

export const commentsAdapter = createEntityAdapter<Comment>({
  sortComparer: (a, b) => a.createdAt - b.createdAt,
});

const initialState = commentsAdapter.setAll(
  commentsAdapter.getInitialState(),
  seedComments,
);

export const commentsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addComment, (state, action) => {
      commentsAdapter.addOne(state, action.payload);
    })
    .addCase(deleteComment, (state, action) => {
      commentsAdapter.removeOne(state, action.payload);
    })
    .addCase(deletePost, (state, action) => {
      const relatedIds = state.ids.filter(
        (id) => state.entities[id]?.postId === action.payload,
      );
      commentsAdapter.removeMany(state, relatedIds);
    });
});
