import { useState } from 'react';
import type { FormEvent } from 'react';
import { addPost } from '../store/actions';
import { useAppDispatch } from '../store/store';
import { Button } from './Button';
import { TextField } from './TextField';

export function PostForm() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;
    dispatch(addPost(text));
    setText('');
  };

  return (
    <form className="card card--form" onSubmit={handleSubmit}>
      <TextField
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новый пост ..."
        aria-label="Текст нового поста"
      />
      <Button type="submit" disabled={!text.trim()}>
        Добавить
      </Button>
    </form>
  );
}
