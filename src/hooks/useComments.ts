import { useEffect, useState } from 'react';
import { Post } from '../types/Post';
import { Comment, CommentData } from '../types/Comment';
import { addComment, deleteComment, getComments } from '../api/getComments';
import { ErrorMessage } from '../types/ErrorMessage';

export function useComments(postId: Post['id']) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<ErrorMessage>(
    ErrorMessage.None,
  );
  const [formIsOpened, setFormIsOpened] = useState(false);
  const [isAddingComment, setIsAddingComment] = useState(false);
  const [addCommentError, setAddCommentError] = useState<ErrorMessage>(
    ErrorMessage.None,
  );
  const [failedDeleteIds, setFailedDeleteIds] = useState<number[]>([]);

  useEffect(() => {
    setIsLoading(true);
    setComments([]);
    setErrorMessage(ErrorMessage.None);
    setFormIsOpened(false);
    setAddCommentError(ErrorMessage.None);
    setFailedDeleteIds([]);

    getComments(postId)
      .then(setComments)
      .catch(() => setErrorMessage(ErrorMessage.CommentsLoading))
      .finally(() => setIsLoading(false));
  }, [postId]);

  function handleAddComment(newComment: CommentData) {
    setIsAddingComment(true);
    setAddCommentError(ErrorMessage.None);

    return addComment({ ...newComment, postId })
      .then(response => {
        setComments(prevComments => [...prevComments, response]);

        return true;
      })
      .catch(() => {
        setAddCommentError(ErrorMessage.CommentAdding);

        return false;
      })
      .finally(() => setIsAddingComment(false));
  }

  function handleDeleteComment(commentToDelete: Comment) {
    const { id } = commentToDelete;

    setFailedDeleteIds(prevIds => prevIds.filter(failedId => failedId !== id));

    setComments(prevComments =>
      prevComments.filter(comment => comment.id !== id),
    );

    deleteComment(id).catch(() => {
      setComments(prevComments => [...prevComments, commentToDelete]);

      setFailedDeleteIds(prevIds => [...prevIds, id]);
    });
  }

  return {
    comments,
    isLoading,
    errorMessage,
    formIsOpened,
    setFormIsOpened,
    isAddingComment,
    addCommentError,
    failedDeleteIds,
    handleAddComment,
    handleDeleteComment,
  };
}
