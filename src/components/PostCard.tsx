import { useEffect, useState } from 'react';
import {
  cancelEditPost,
  openDeleteModal,
  startEditPost,
  toggleComments,
  updatePost,
} from '../store/actions';
import {
  selectCommentsCountByPostId,
  selectIsCommentsExpanded,
  selectIsEditingPost,
} from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store/store';
import type { Post } from '../types';
import { Button } from './Button';
import { CommentsSection } from './CommentsSection';

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const dispatch = useAppDispatch();
  const commentsCount = useAppSelector((state) =>
    selectCommentsCountByPostId(state, post.id),
  );
  const isExpanded = useAppSelector((state) => selectIsCommentsExpanded(state, post.id));
  const isEditing = useAppSelector((state) => selectIsEditingPost(state, post.id));
  const [draft, setDraft] = useState(post.text);

  useEffect(() => {
    if (isEditing) {
      setDraft(post.text);
    }
  }, [isEditing, post.text]);

  const handleSave = () => {
    if (!draft.trim()) return;
    dispatch(updatePost({ id: post.id, text: draft }));
    dispatch(cancelEditPost());
  };

  return (
    <article className="card post-card">
      {isEditing ? (
        <textarea
          className="field field--area"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="Редактирование поста"
          rows={3}
        />
      ) : (
        <p className="post-card__text">{post.text}</p>
      )}

      {isExpanded ? (
        <CommentsSection postId={post.id} />
      ) : (
        <div className="post-card__toolbar">
          <div className="post-card__toolbar-start">
            <Button onClick={() => dispatch(toggleComments(post.id))}>
              Комментировать
            </Button>
            <span className="post-card__count">
              Количество комментариев - {commentsCount}
            </span>
          </div>
          <div className="post-card__toolbar-end">
            {isEditing ? (
              <>
                <Button onClick={handleSave} disabled={!draft.trim()}>
                  Сохранить
                </Button>
                <Button variant="accent" onClick={() => dispatch(cancelEditPost())}>
                  Отмена
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="accent"
                  onClick={() => dispatch(startEditPost(post.id))}
                >
                  Изменить
                </Button>
                <Button
                  variant="accent"
                  onClick={() =>
                    dispatch(openDeleteModal({ entityType: 'post', entityId: post.id }))
                  }
                >
                  Удалить
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
