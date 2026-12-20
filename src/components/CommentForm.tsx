import { useState } from 'react';
import type { FormEvent } from 'react';
import { addComment } from '../store/actions';
import { useAppDispatch } from '../store/store';
import { Button } from './Button';
import { TextField } from './TextField';

type CommentFormProps = {
  postId: string;
};

export function CommentForm({ postId }: CommentFormProps) {
  const dispatch = useAppDispatch();
  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;
    dispatch(addComment(postId, text));
    setText('');
  };

  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <TextField
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новый комментарий..."
        aria-label="Текст нового комментария"
      />
      <Button type="submit" disabled={!text.trim()}>
        Добавить
      </Button>
    </form>
  );
}
