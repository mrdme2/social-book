export type EntityType = 'post' | 'comment';

export type Post = {
  id: string;
  text: string;
  createdAt: number;
};

export type Comment = {
  id: string;
  postId: string;
  text: string;
  createdAt: number;
};

export type ModalState = {
  isOpen: boolean;
  entityType: EntityType | null;
  entityId: string | null;
};

export type UiState = {
  expandedPostIds: string[];
  editingPostId: string | null;
  modal: ModalState;
};
