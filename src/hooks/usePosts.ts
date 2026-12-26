import { useRef, useState } from 'react';
import { User } from '../types/User';
import { Post } from '../types/Post';
import { getPosts } from '../api/getPosts';
import { ErrorMessage } from '../types/ErrorMessage';

type PostsState = {
  selectedUser: User | null;
  userPosts: Post[];
  isLoading: boolean;
  errorMessage: ErrorMessage;
  selectedPost: Post | null;
};

const initialState: PostsState = {
  selectedUser: null,
  userPosts: [],
  isLoading: false,
  errorMessage: ErrorMessage.None,
  selectedPost: null,
};

export function usePosts() {
  const [state, setState] = useState<PostsState>(initialState);
  const requestVersion = useRef(0);

  function handleSelectUser(user: User) {
    const version = ++requestVersion.current;

    setState({
      selectedUser: user,
      userPosts: [],
      isLoading: true,
      errorMessage: ErrorMessage.None,
      selectedPost: null,
    });

    getPosts(user.id)
      .then(userPosts => {
        if (requestVersion.current !== version) {
          return;
        }

        setState(prevState => ({
          ...prevState,
          userPosts,
          isLoading: false,
        }));
      })
      .catch(() => {
        if (requestVersion.current !== version) {
          return;
        }

        setState(prevState => ({
          ...prevState,
          errorMessage: ErrorMessage.PostsLoading,
          isLoading: false,
        }));
      });
  }

  function setSelectedPost(selectedPost: Post | null) {
    setState(prevState => ({
      ...prevState,
      selectedPost,
    }));
  }

  const showNoPostsMessage =
    state.userPosts.length === 0 &&
    state.selectedUser !== null &&
    !state.isLoading &&
    !state.errorMessage;

  return {
    ...state,
    setSelectedPost,
    handleSelectUser,
    showNoPostsMessage,
  };
}
