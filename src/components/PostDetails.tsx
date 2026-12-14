import React, { useState, useEffect, useRef } from 'react';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { Post } from '../types/Post';
import { Comment, CommentData } from '../types/Comment';
import { addComment, deleteComment, getPostComments } from '../api/commentApi';
import PropTypes from 'prop-types';

type Props = {
  post: Post;
};

export const PostDetails: React.FC<Props> = ({ post }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isCommentsLoading, setIsCommentsLoading] = useState(false);
  const [commentsError, setCommentsError] = useState('');
  const [isCommentFormOpen, setIsCommentFormOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const isActiveRef = useRef(true);

  useEffect(() => {
    setIsCommentsLoading(true);
    setCommentsError('');
    setComments([]);
    setIsCommentFormOpen(false);
    setDeleteError('');
    let isCurrent = true;

    isActiveRef.current = true;

    getPostComments(post.id)
      .then(loadedComments => {
        if (isCurrent) {
          setComments(loadedComments);
        }
      })
      .catch(() => {
        if (isCurrent) {
          setCommentsError('Something went wrong');
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsCommentsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
      isActiveRef.current = false;
    };
  }, [post.id]);

  const handleAddComment = (data: CommentData) => {
    return addComment(post.id, data).then(createdComment => {
      if (!isActiveRef.current) {
        return;
      }

      setComments(currentComments => [...currentComments, createdComment]);
    });
  };

  const handleDeleteComment = (commentId: number) => {
    const commentToDelete = comments.find(comment => commentId === comment.id);

    if (!commentToDelete) {
      return;
    }

    setComments(currentComments =>
      currentComments.filter(comment => comment.id !== commentId),
    );
    setDeleteError('');

    return deleteComment(commentId).catch(() => {
      if (!isActiveRef.current) {
        return;
      }

      setComments(currentComments => [...currentComments, commentToDelete]);
      setDeleteError('Unable to delete a comment');
    });
  };

  return (
    <div className="content" data-cy="PostDetails">
      <div className="block">
        <h2 data-cy="PostTitle">
          #{post.id}: {post.title}
        </h2>

        <p data-cy="PostBody">{post.body}</p>
      </div>

      <div className="block">
        {isCommentsLoading && <Loader />}
        {!isCommentsLoading && commentsError && (
          <div className="notification is-danger" data-cy="CommentsError">
            {commentsError}
          </div>
        )}

        {!isCommentsLoading && !commentsError && comments.length === 0 && (
          <p className="title is-4" data-cy="NoCommentsMessage">
            No comments yet
          </p>
        )}

        {deleteError && <p className="help is-danger">{deleteError}</p>}

        {!isCommentsLoading && !commentsError && comments.length > 0 && (
          <>
            <p className="title is-4">Comments:</p>
            {comments.map(comment => {
              return (
                <article
                  key={comment.id}
                  className="message is-small"
                  data-cy="Comment"
                >
                  <div className="message-header">
                    <a href={`mailto:${comment.email}`} data-cy="CommentAuthor">
                      {comment.name}
                    </a>
                    <button
                      data-cy="CommentDelete"
                      type="button"
                      className="delete is-small"
                      aria-label="delete"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      delete button
                    </button>
                  </div>

                  <div className="message-body" data-cy="CommentBody">
                    {comment.body}
                  </div>
                </article>
              );
            })}
          </>
        )}
        {!isCommentsLoading && !commentsError && !isCommentFormOpen && (
          <button
            data-cy="WriteCommentButton"
            type="button"
            className="button is-link"
            onClick={() => setIsCommentFormOpen(true)}
          >
            Write a comment
          </button>
        )}
      </div>
      {isCommentFormOpen && <NewCommentForm onAdd={handleAddComment} />}
    </div>
  );
};

PostDetails.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.number.isRequired,
    userId: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
  }).isRequired,
};
