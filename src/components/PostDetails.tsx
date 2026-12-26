import React from 'react';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { Post } from '../types/Post';
import { useComments } from '../hooks/useComments';
import { ErrorMessage } from '../types/ErrorMessage';
import { postPropType } from '../types/postPropType';

type Props = {
  selectedPost: Post;
};

export const PostDetails: React.FC<Props> = ({ selectedPost }) => {
  const {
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
  } = useComments(selectedPost.id);

  return (
    <div className="content" data-cy="PostDetails">
      <div className="content" data-cy="PostDetails">
        <div className="block">
          <h2 data-cy="PostTitle">
            {`#${selectedPost.id}: ${selectedPost.title}`}
          </h2>

          <p data-cy="PostBody">{selectedPost.body}</p>
        </div>

        <div className="block">
          {isLoading && <Loader />}

          {errorMessage && (
            <div className="notification is-danger" data-cy="CommentsError">
              {errorMessage}
            </div>
          )}

          {comments.length === 0 && !errorMessage && !isLoading && (
            <p className="title is-4" data-cy="NoCommentsMessage">
              No comments yet
            </p>
          )}

          {comments.length > 0 && !errorMessage && (
            <>
              <p className="title is-4">Comments:</p>

              {comments.map(comment => (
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
                      onClick={() => handleDeleteComment(comment)}
                    >
                      delete button
                    </button>
                  </div>

                  <div className="message-body" data-cy="CommentBody">
                    {comment.body}
                  </div>

                  {failedDeleteIds.includes(comment.id) && (
                    <div className="notification is-danger is-light mt-4">
                      <p>{ErrorMessage.CommentDeleting}</p>

                      <button
                        type="button"
                        className="button is-danger is-small mt-3"
                        onClick={() => handleDeleteComment(comment)}
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </>
          )}

          {!formIsOpened && !isLoading && !errorMessage && (
            <button
              data-cy="WriteCommentButton"
              type="button"
              className="button is-link"
              onClick={() => setFormIsOpened(true)}
            >
              Write a comment
            </button>
          )}
        </div>

        {formIsOpened && (
          <NewCommentForm
            isAddingComment={isAddingComment}
            onAdd={handleAddComment}
            addCommentError={addCommentError}
          />
        )}
      </div>
    </div>
  );
};

PostDetails.propTypes = {
  selectedPost: postPropType.isRequired,
};
