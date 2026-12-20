import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './reducers/rootReducer';
import { commentsAdapter } from './reducers/commentsReducer';
import { postsAdapter } from './reducers/postsReducer';

const postsSelectors = postsAdapter.getSelectors((state: RootState) => state.posts);
const commentsSelectors = commentsAdapter.getSelectors(
  (state: RootState) => state.comments,
);

export const selectAllPosts = postsSelectors.selectAll;
export const selectPostById = postsSelectors.selectById;

export const selectAllComments = commentsSelectors.selectAll;
export const selectCommentById = commentsSelectors.selectById;

export const selectCommentsByPostId = createSelector(
  [selectAllComments, (_state: RootState, postId: string) => postId],
  (comments, postId) => comments.filter((comment) => comment.postId === postId),
);

export const selectCommentsCountByPostId = createSelector(
  [selectCommentsByPostId],
  (comments) => comments.length,
);

export const selectIsCommentsExpanded = (state: RootState, postId: string) =>
  state.ui.expandedPostIds.includes(postId);

export const selectEditingPostId = (state: RootState) => state.ui.editingPostId;

export const selectIsEditingPost = (state: RootState, postId: string) =>
  state.ui.editingPostId === postId;

export const selectModal = (state: RootState) => state.ui.modal;

export const selectModalText = (state: RootState) => {
  const { isOpen, entityType, entityId } = state.ui.modal;
  if (!isOpen || !entityType || !entityId) return '';

  if (entityType === 'post') {
    return selectPostById(state, entityId)?.text ?? '';
  }

  return selectCommentById(state, entityId)?.text ?? '';
};
