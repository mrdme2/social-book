import type { Comment, Post } from '../types';

const POST_TEXT =
  'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.';

export const seedPosts: Post[] = [
  {
    id: 'post-1',
    text: POST_TEXT,
    createdAt: 1_700_000_002_000,
  },
  {
    id: 'post-2',
    text: POST_TEXT,
    createdAt: 1_700_000_001_000,
  },
];

export const seedComments: Comment[] = [
  {
    id: 'comment-1-1',
    postId: 'post-1',
    text: 'Первый комментарий к выше созданному посту',
    createdAt: 1_700_000_003_000,
  },
  {
    id: 'comment-1-2',
    postId: 'post-1',
    text: 'Второй комментарий к выше созданному посту',
    createdAt: 1_700_000_004_000,
  },
  {
    id: 'comment-2-1',
    postId: 'post-2',
    text: 'Первый комментарий к выше созданному посту',
    createdAt: 1_700_000_003_000,
  },
  {
    id: 'comment-2-2',
    postId: 'post-2',
    text: 'Второй комментарий к выше созданному посту',
    createdAt: 1_700_000_004_000,
  },
];
