import { ConfirmModal } from './components/ConfirmModal';
import { PostForm } from './components/PostForm';
import { PostList } from './components/PostList';

export default function App() {
  return (
    <div className="page">
      <main className="feed">
        <PostForm />
        <PostList />
      </main>
      <ConfirmModal />
    </div>
  );
}
