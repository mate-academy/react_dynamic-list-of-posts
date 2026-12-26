import { useLayoutEffect, useRef, useState } from 'react';
import { Post } from '../types/Post';
import { Comment, CommentData } from '../types/Comment';
import { addComment, deleteComment, getComments } from '../api/getComments';
import { ErrorMessage } from '../types/ErrorMessage';

type CommentsState = {
  comments: Comment[];
  isLoading: boolean;
  errorMessage: ErrorMessage;
  formIsOpened: boolean;
  isAddingComment: boolean;
  addCommentError: ErrorMessage;
  failedDeleteIds: number[];
};

const initialState: CommentsState = {
  comments: [],
  isLoading: true,
  errorMessage: ErrorMessage.None,
  formIsOpened: false,
  isAddingComment: false,
  addCommentError: ErrorMessage.None,
  failedDeleteIds: [],
};

export function useComments(postId: Post['id']) {
  const [state, setState] = useState<CommentsState>(initialState);
  const requestVersion = useRef(0);

  useLayoutEffect(() => {
    const version = ++requestVersion.current;

    setState(initialState);

    getComments(postId)
      .then(comments => {
        if (requestVersion.current !== version) {
          return;
        }

        setState(prevState => ({
          ...prevState,
          comments,
          isLoading: false,
        }));
      })
      .catch(() => {
        if (requestVersion.current !== version) {
          return;
        }

        setState(prevState => ({
          ...prevState,
          errorMessage: ErrorMessage.CommentsLoading,
          isLoading: false,
        }));
      });

    return () => {
      requestVersion.current += 1;
    };
  }, [postId]);

  function setFormIsOpened(formIsOpened: boolean) {
    setState(prevState => ({
      ...prevState,
      formIsOpened,
    }));
  }

  function handleAddComment(newComment: CommentData) {
    const version = requestVersion.current;

    setState(prevState => ({
      ...prevState,
      isAddingComment: true,
      addCommentError: ErrorMessage.None,
    }));

    return addComment({ ...newComment, postId })
      .then(response => {
        if (requestVersion.current !== version) {
          return false;
        }

        setState(prevState => ({
          ...prevState,
          comments: [...prevState.comments, response],
          isAddingComment: false,
        }));

        return true;
      })
      .catch(() => {
        if (requestVersion.current !== version) {
          return false;
        }

        setState(prevState => ({
          ...prevState,
          addCommentError: ErrorMessage.CommentAdding,
          isAddingComment: false,
        }));

        return false;
      });
  }

  function handleDeleteComment(commentToDelete: Comment) {
    const { id } = commentToDelete;
    const version = requestVersion.current;

    setState(prevState => ({
      ...prevState,
      failedDeleteIds: prevState.failedDeleteIds.filter(
        failedId => failedId !== id,
      ),
      comments: prevState.comments.filter(comment => comment.id !== id),
    }));

    deleteComment(id).catch(() => {
      if (requestVersion.current !== version) {
        return;
      }

      setState(prevState => ({
        ...prevState,
        comments: [...prevState.comments, commentToDelete],
        failedDeleteIds: [...prevState.failedDeleteIds, id],
      }));
    });
  }

  return {
    ...state,
    setFormIsOpened,
    handleAddComment,
    handleDeleteComment,
  };
}
