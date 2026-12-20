import { createAction } from '@reduxjs/toolkit';
import { ADD_POST, DELETE_POST, UPDATE_POST } from '../actionTypes';

export const addPost = createAction(ADD_POST, (text: string) => ({
  payload: {
    id: crypto.randomUUID(),
    text: text.trim(),
    createdAt: Date.now(),
  },
}));

export const updatePost = createAction<{ id: string; text: string }>(UPDATE_POST);

export const deletePost = createAction<string>(DELETE_POST);
