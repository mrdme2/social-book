import { createAction } from '@reduxjs/toolkit';
import { ADD_COMMENT, DELETE_COMMENT } from '../actionTypes';

export const addComment = createAction(
  ADD_COMMENT,
  (postId: string, text: string) => ({
    payload: {
      id: crypto.randomUUID(),
      postId,
      text: text.trim(),
      createdAt: Date.now(),
    },
  }),
);

export const deleteComment = createAction<string>(DELETE_COMMENT);
