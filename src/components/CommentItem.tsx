import { openDeleteModal } from '../store/actions';
import { useAppDispatch } from '../store/store';
import type { Comment } from '../types';
import { Button } from './Button';

type CommentItemProps = {
  comment: Comment;
};

export function CommentItem({ comment }: CommentItemProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="comment-row">
      <p className="field field--static">{comment.text}</p>
      <Button
        variant="accent"
        onClick={() =>
          dispatch(openDeleteModal({ entityType: 'comment', entityId: comment.id }))
        }
      >
        Удалить
      </Button>
    </div>
  );
}
