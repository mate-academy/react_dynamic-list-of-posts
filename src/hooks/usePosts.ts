import { useState } from 'react';
import { User } from '../types/User';
import { Post } from '../types/Post';
import { getPosts } from '../api/getPosts';
import { ErrorMessage } from '../types/ErrorMessage';

export function usePosts() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<ErrorMessage>(
    ErrorMessage.None,
  );
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  function handleGetPosts(userId: Post['userId']) {
    setErrorMessage(ErrorMessage.None);
    setIsLoading(true);
    setUserPosts([]);

    getPosts(userId)
      .then(setUserPosts)
      .catch(() => setErrorMessage(ErrorMessage.PostsLoading))
      .finally(() => setIsLoading(false));
  }

  function handleSelectUser(user: User) {
    setSelectedUser(user);
    handleGetPosts(user.id);
    setSelectedPost(null);
  }

  const showNoPostsMessage =
    userPosts.length === 0 &&
    selectedUser !== null &&
    !isLoading &&
    !errorMessage;

  return {
    selectedUser,
    userPosts,
    isLoading,
    errorMessage,
    selectedPost,
    setSelectedPost,
    handleSelectUser,
    showNoPostsMessage,
  };
}
