import { combineReducers } from '@reduxjs/toolkit';
import { commentsReducer } from './commentsReducer';
import { postsReducer } from './postsReducer';
import { uiReducer } from './uiReducer';

export const rootReducer = combineReducers({
  posts: postsReducer,
  comments: commentsReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
