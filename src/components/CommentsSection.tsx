import { toggleComments } from '../store/actions';
import { selectCommentsByPostId } from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store/store';
import { Button } from './Button';
import { CommentForm } from './CommentForm';
import { CommentItem } from './CommentItem';

type CommentsSectionProps = {
  postId: string;
};

export function CommentsSection({ postId }: CommentsSectionProps) {
  const dispatch = useAppDispatch();
  const comments = useAppSelector((state) => selectCommentsByPostId(state, postId));

  return (
    <div className="comments">
      <CommentForm postId={postId} />
      <div className="comments__list">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
      <Button onClick={() => dispatch(toggleComments(postId))}>Скрыть</Button>
    </div>
  );
}
