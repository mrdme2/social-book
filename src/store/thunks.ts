import { closeModal, deleteComment, deletePost } from './actions';
import type { RootState } from './reducers/rootReducer';
import type { AppDispatch } from './store';

export const confirmDelete = () => (dispatch: AppDispatch, getState: () => RootState) => {
  const { isOpen, entityType, entityId } = getState().ui.modal;

  if (!isOpen || !entityType || !entityId) {
    dispatch(closeModal());
    return;
  }

  if (entityType === 'post') {
    dispatch(deletePost(entityId));
  } else {
    dispatch(deleteComment(entityId));
  }

  dispatch(closeModal());
};
