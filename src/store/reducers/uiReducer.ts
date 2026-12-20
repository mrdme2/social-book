import { createReducer } from '@reduxjs/toolkit';
import type { UiState } from '../../types';
import {
  cancelEditPost,
  closeModal,
  deletePost,
  openDeleteModal,
  startEditPost,
  toggleComments,
} from '../actions';

const initialState: UiState = {
  expandedPostIds: ['post-2'],
  editingPostId: null,
  modal: {
    isOpen: false,
    entityType: null,
    entityId: null,
  },
};

export const uiReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(toggleComments, (state, action) => {
      const postId = action.payload;
      const isExpanded = state.expandedPostIds.includes(postId);

      if (isExpanded) {
        state.expandedPostIds = state.expandedPostIds.filter((id) => id !== postId);
        return;
      }

      state.expandedPostIds.push(postId);
      if (state.editingPostId === postId) {
        state.editingPostId = null;
      }
    })
    .addCase(startEditPost, (state, action) => {
      state.editingPostId = action.payload;
      state.expandedPostIds = state.expandedPostIds.filter((id) => id !== action.payload);
    })
    .addCase(cancelEditPost, (state) => {
      state.editingPostId = null;
    })
    .addCase(openDeleteModal, (state, action) => {
      state.modal = {
        isOpen: true,
        entityType: action.payload.entityType,
        entityId: action.payload.entityId,
      };
    })
    .addCase(closeModal, (state) => {
      state.modal = {
        isOpen: false,
        entityType: null,
        entityId: null,
      };
    })
    .addCase(deletePost, (state, action) => {
      state.expandedPostIds = state.expandedPostIds.filter((id) => id !== action.payload);
      if (state.editingPostId === action.payload) {
        state.editingPostId = null;
      }
    });
});
