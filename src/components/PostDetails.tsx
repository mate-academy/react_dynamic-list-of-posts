import React, { useEffect, useState } from 'react';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { Post } from '../types/Post';
import { Comment } from '../types/Comment';
import PropTypes from 'prop-types';

type Props = {
  post: Post;
};

export const PostDetails: React.FC<Props> = ({ post }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [hasCommentsError, setHasCommentsError] = useState(false);
  const [isWritingComment, setIsWritingComment] = useState(false);
  const [hasDeleteCommentError, setHasDeleteCommentError] = useState(false);

  useEffect(() => {
    setIsLoadingComments(true);
    setHasCommentsError(false);
    setIsWritingComment(false);
    setComments([]);

    let ignore = false;

    import('../api/comments').then(({ getPostComments }) => {
      getPostComments(post.id)
        .then(commentsFromServer => {
          if (!ignore) {
            setComments(commentsFromServer);
          }
        })
        .catch(() => {
          if (!ignore) {
            setHasCommentsError(true);
          }
        })
        .finally(() => {
          if (!ignore) {
            setIsLoadingComments(false);
          }
        });
    });

    return () => {
      ignore = true;
    };
  }, [post.id]);

  const handleCommentDelete = (commentId: number) => {
    const commentToDelete = comments.find(comment => comment.id === commentId);

    setHasDeleteCommentError(false);

    setComments(currentComments =>
      currentComments.filter(comment => comment.id !== commentId),
    );

    import('../api/comments').then(({ deleteComment }) => {
      deleteComment(commentId).catch(() => {
        setHasDeleteCommentError(true);
        if (commentToDelete) {
          setComments(currentComments => [...currentComments, commentToDelete]);
        }
      });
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
        {isLoadingComments && <Loader />}

        {hasCommentsError && (
          <div className="notification is-danger" data-cy="CommentsError">
            Something went wrong
          </div>
        )}

        {!isLoadingComments && !hasCommentsError && comments.length === 0 && (
          <p className="title is-4" data-cy="NoCommentsMessage">
            No comments yet
          </p>
        )}

        {comments.length > 0 && <p className="title is-4">Comments:</p>}

        {comments.map(comment => (
          <article
            className="message is-small"
            data-cy="Comment"
            key={comment.id}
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
                onClick={() => handleCommentDelete(comment.id)}
              >
                delete button
              </button>
            </div>

            <div className="message-body" data-cy="CommentBody">
              {comment.body}
            </div>
          </article>
        ))}

        {hasDeleteCommentError && (
          <div className="notification is-danger">
            Unable to delete a comment
          </div>
        )}

        {!isLoadingComments && !hasCommentsError && !isWritingComment && (
          <button
            data-cy="WriteCommentButton"
            type="button"
            className="button is-link"
            onClick={() => setIsWritingComment(true)}
          >
            Write a comment
          </button>
        )}
      </div>

      {isWritingComment && (
        <NewCommentForm
          postId={post.id}
          onAdd={newComment =>
            setComments(currentComments => [...currentComments, newComment])
          }
        />
      )}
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
