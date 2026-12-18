import React, { useEffect, useState } from 'react';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { Post } from '../types/Post';
import { Comment } from '../types/Comment';
import { client } from '../utils/fetchClient';

type Props = {
  selectedPosts: Post | null;
  isError: boolean;
  setErrorMessage: (setErrorMessage: string) => void;
  setIsError: (setIsError: boolean) => void;
}

export const PostDetails: React.FC<Props> = ({
  selectedPosts, isError, setErrorMessage, setIsError
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [postIsLoad, setPostIsLoad] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(true);

  const handleShowsForm = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsFormVisible(true);
  };

  const handleDeleteComment = (commentId: number) => {
    const filteredComments = comments.filter(comment => comment.id !== commentId);
    setComments(filteredComments);

    client.delete(`/comments/${commentId}`)
      .catch(() => {
        setComments(comments);
        setIsError(true);
      })
  };

  useEffect(() => {
    if (!selectedPosts?.id) {
      return;
    }

    setPostIsLoad(true);
    client.get<Comment[]>(`/comments?postId=${selectedPosts?.id}`)
      .then(result => setComments(result))
      .catch(() => {
        setErrorMessage('Error');
        setIsError(true);
      })
      .finally(() => {
        setErrorMessage('');
        setIsError(false);
        setPostIsLoad(false);
      })
  }, [selectedPosts?.id]);

  useEffect(() => {
    setIsFormVisible(false);
  }, [selectedPosts?.id]);

  return (
    <div className="content" data-cy="PostDetails">
      <div className="content" data-cy="PostDetails">

        <div className="block">
          {selectedPosts && (
            <>
              <h2 data-cy="PostTitle">
                {selectedPosts.title}
              </h2>
              <p data-cy="PostBody">
                {selectedPosts.body}
              </p>
            </>
          )}
        </div>

        <div className="block" data-cy="Loader">
          {postIsLoad ? (
            <Loader />
          ) : isError ? (
            <div className="notification is-danger" data-cy="CommentsError">
              Something went wrong
            </div>
          ) : comments.length === 0 ? (
            <p className="title is-4" data-cy="NoCommentsMessage">
              No comments yet
            </p>
          ) : (<p className="title is-4">Comments:</p>)
          }

          {comments.map(comment =>
            <article
              key={comment.id}
              className="message is-small" data-cy="Comment">
              <div className="message-header">
                <a href={`mailto:${comment.email}`} data-cy="CommentAuthor">
                  #{comment.id}: {comment.name}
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
          )}

          {isFormVisible ?
            <NewCommentForm
              postId={selectedPosts?.id}
              onCommentCreated={(comments) => setComments(prevComment => [...prevComment, comments])}
              isError={isError}
              setIsError={setIsError}
              setErrorMessage={setErrorMessage}
            /> :
            <button
              data-cy="WriteCommentButton"
              type="button"
              className="button is-link"
              onClick={handleShowsForm}
            >
              Write a comment
            </button>
          }

        </div>
      </div>
    </div>
  );
};
