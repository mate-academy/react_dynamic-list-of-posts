import React, { useEffect, useState } from 'react';
import { Post } from '../types/Post';
import { Comment } from '../types/Comment';
import { getComments, addComment, deleteComment } from '../api';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { CommentItem } from './CommentItem';

type Props = {
  post: Post;
};

type CommentData = Pick<Comment, 'name' | 'email' | 'body'>;

export const PostDetails: React.FC<Props> = ({ post }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const [deletingIds, setDeletingIds] = useState<number[]>([]);

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setHasError(false);
    setComments([]);

    getComments(post.id)
      .then(commentsFromServer => {
        if (isActive) {
          setComments(commentsFromServer);
        }
      })
      .catch(() => {
        if (isActive) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [post.id]);

  const handleAddComment = async (data: CommentData) => {
    const newComment = await addComment({
      ...data,
      postId: post.id,
    });

    setComments(currentComments => [...currentComments, newComment]);
  };

  const handleDeleteComment = async (commentId: number) => {
    if (deletingIds.includes(commentId)) {
      return;
    }

    setDeleteError(false);
    setDeletingIds(currentIds => [...currentIds, commentId]);

    try {
      await deleteComment(commentId);

      setComments(currentComments =>
        currentComments.filter(comment => comment.id !== commentId),
      );
    } catch {
      setDeleteError(true);
    } finally {
      setDeletingIds(currentIds => currentIds.filter(id => id !== commentId));
    }
  };

  const visibleComments = comments.filter(
    comment => !deletingIds.includes(comment.id),
  );

  return (
    <div className="content" data-cy="PostDetails">
      <div className="block">
        <h2 data-cy="PostTitle">
          #{post.id}: {post.title}
        </h2>

        <p data-cy="PostBody">{post.body}</p>
      </div>

      <div className="block">
        {isLoading && <Loader />}

        {!isLoading && hasError && (
          <div className="notification is-danger" data-cy="CommentsError">
            Something went wrong
          </div>
        )}

        {!isLoading && !hasError && (
          <>
            {visibleComments.length === 0 ? (
              <p className="title is-4" data-cy="NoCommentsMessage">
                No comments yet
              </p>
            ) : (
              <>
                <p className="title is-4">Comments:</p>

                {visibleComments.map(comment => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    onDelete={handleDeleteComment}
                  />
                ))}
              </>
            )}

            {deleteError && (
              <div
                className="notification is-danger"
                data-cy="DeleteCommentError"
              >
                Unable to delete a comment. Please try again.
              </div>
            )}

            {!isFormOpen && (
              <button
                data-cy="WriteCommentButton"
                type="button"
                className="button is-link"
                onClick={() => setIsFormOpen(true)}
              >
                Write a comment
              </button>
            )}
          </>
        )}
      </div>

      {isFormOpen && <NewCommentForm onAdd={handleAddComment} />}
    </div>
  );
};
