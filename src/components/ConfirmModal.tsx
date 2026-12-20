import { useEffect } from 'react';
import { closeModal } from '../store/actions';
import { selectModal, selectModalText } from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store/store';
import { confirmDelete } from '../store/thunks';
import { Button } from './Button';

export function ConfirmModal() {
  const dispatch = useAppDispatch();
  const modal = useAppSelector(selectModal);
  const text = useAppSelector(selectModalText);

  useEffect(() => {
    if (!modal.isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dispatch(closeModal());
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dispatch, modal.isOpen]);

  if (!modal.isOpen) return null;

  return (
    <div className="modal-overlay" role="presentation">
      <div
        className="card modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
      >
        <p id="confirm-modal-title" className="modal__text">
          {text}
        </p>
        <div className="modal__actions">
          <Button onClick={() => dispatch(confirmDelete())}>Подтвердить</Button>
          <Button variant="accent" onClick={() => dispatch(closeModal())}>
            Закрыть
          </Button>
        </div>
      </div>
    </div>
  );
}
