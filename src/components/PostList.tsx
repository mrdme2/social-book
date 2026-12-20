import { selectAllPosts } from '../store/selectors';
import { useAppSelector } from '../store/store';
import { PostCard } from './PostCard';

export function PostList() {
  const posts = useAppSelector(selectAllPosts);

  if (posts.length === 0) {
    return (
      <div className="card empty-state">
        Пока нет постов. Напишите первый!
      </div>
    );
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
