import React, { useState } from 'react';
import { Comment } from '../types/Comment';

type Props = {
  postId: number;
  onAdd: (comment: Comment) => void;
};

export const NewCommentForm: React.FC<Props> = ({ postId, onAdd }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [body, setBody] = useState('');
  const [hasTrimmedSubmit, setHasTrimmedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasAddCommentError, setHasAddCommentError] = useState(false);

  const handleSubmit = event => {
    event.preventDefault();
    setHasTrimmedSubmit(true);

    if (!name.trim() || !email.trim() || !body.trim()) {
      return;
    }

    setIsSubmitting(true);
    setHasAddCommentError(false);

    import('../api/comments').then(({ addComment }) => {
      addComment(postId, {
        name: name.trim(),
        email: email.trim(),
        body: body.trim(),
      })
        .then(comment => {
          onAdd(comment);
          setBody('');
          setHasTrimmedSubmit(false);
        })
        .catch(() => setHasAddCommentError(true))
        .finally(() => setIsSubmitting(false));
    });
  };

  return (
    <form data-cy="NewCommentForm" onSubmit={handleSubmit}>
      <div className="field" data-cy="NameField">
        <label className="label" htmlFor="comment-author-name">
          Author Name
        </label>

        <div className="control has-icons-left has-icons-right">
          <input
            type="text"
            name="name"
            id="comment-author-name"
            placeholder="Name Surname"
            className={`input ${hasTrimmedSubmit && !name.trim() ? 'is-danger' : ''}`}
            value={name}
            onChange={event => setName(event.target.value)}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-user" />
          </span>

          {hasTrimmedSubmit && !name.trim() && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {hasTrimmedSubmit && !name.trim() && (
          <p className="help is-danger" data-cy="ErrorMessage">
            Name is required
          </p>
        )}
      </div>

      <div className="field" data-cy="EmailField">
        <label className="label" htmlFor="comment-author-email">
          Author Email
        </label>

        <div className="control has-icons-left has-icons-right">
          <input
            type="text"
            name="email"
            id="comment-author-email"
            placeholder="email@test.com"
            className={`input ${hasTrimmedSubmit && !email.trim() ? 'is-danger' : ''}`}
            value={email}
            onChange={event => setEmail(event.target.value)}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-envelope" />
          </span>

          {hasTrimmedSubmit && !email.trim() && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {hasTrimmedSubmit && !email.trim() && (
          <p className="help is-danger" data-cy="ErrorMessage">
            Email is required
          </p>
        )}
      </div>

      <div className="field" data-cy="BodyField">
        <label className="label" htmlFor="comment-body">
          Comment Text
        </label>

        <div className="control">
          <textarea
            id="comment-body"
            name="body"
            placeholder="Type comment here"
            className={`textarea ${hasTrimmedSubmit && !body.trim() ? 'is-danger' : ''}`}
            value={body}
            onChange={event => setBody(event.target.value)}
          />
        </div>

        {hasTrimmedSubmit && !body.trim() && (
          <p className="help is-danger" data-cy="ErrorMessage">
            Enter some text
          </p>
        )}
      </div>

      {hasAddCommentError && (
        <div className="notification is-danger">Unable to add a comment</div>
      )}

      <div className="field is-grouped">
        <div className="control">
          <button
            type="submit"
            className={`button is-link ${isSubmitting ? 'is-loading' : ''}`}
          >
            Add
          </button>
        </div>

        <div className="control">
          {/* eslint-disable-next-line react/button-has-type */}
          <button
            type="reset"
            className="button is-link is-light"
            onClick={() => {
              setName('');
              setEmail('');
              setBody('');
              setHasAddCommentError(false);
              setHasTrimmedSubmit(false);
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </form>
  );
};
