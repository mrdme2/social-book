import { createAction } from '@reduxjs/toolkit';
import type { EntityType } from '../../types';
import {
  CANCEL_EDIT_POST,
  CLOSE_MODAL,
  OPEN_DELETE_MODAL,
  START_EDIT_POST,
  TOGGLE_COMMENTS,
} from '../actionTypes';

export const toggleComments = createAction<string>(TOGGLE_COMMENTS);

export const startEditPost = createAction<string>(START_EDIT_POST);

export const cancelEditPost = createAction(CANCEL_EDIT_POST);

export const openDeleteModal = createAction<{
  entityType: EntityType;
  entityId: string;
}>(OPEN_DELETE_MODAL);

export const closeModal = createAction(CLOSE_MODAL);
