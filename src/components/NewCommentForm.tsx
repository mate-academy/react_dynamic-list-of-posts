import React, { useState } from 'react';
import { client } from '../utils/fetchClient';
import { Comment } from '../types/Comment';

type Props = {
  onCommentCreated: (onCommentCreated: Comment) => void;
  setIsError: (setIsError: boolean) => void;
  postId: number | undefined;
};

export const NewCommentForm: React.FC<Props> = ({
  onCommentCreated,
  setIsError,
  postId,
}) => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    body: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    body: false,
  })

  const handleClear = (event: React.MouseEvent) => {
    event.preventDefault();
    setValues({
      name: '',
      email: '',
      body: '',
    });
    setErrors({
      name: false,
      email: false,
      body: false,
    });

    setIsError(false);
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    event.preventDefault();
    const { name, value } = event.currentTarget;

    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: false }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedName = values.name.trim();
    const trimmedBody = values.body.trim();
    const trimmedEmail = values.email.trim();

    const nextErrors = {
      name: !trimmedName,
      email: !trimmedEmail,
      body: !trimmedBody,
    }

    setErrors(nextErrors);

    if (nextErrors.body || nextErrors.email || nextErrors.name) {
      return;
    }

    setIsSubmitting(true);
    const newComment = {
      name: trimmedName,
      email: trimmedEmail,
      body: trimmedBody,
      postId: postId,
    };

    client
      .post<Comment>(`/comments/`, newComment)
      .then(result => {
        setValues(previous => ({ ...previous, body: '' }));
        onCommentCreated(result);
      })
      .catch(() => {
        setIsError(true);
      })
      .finally(() => {
        setIsSubmitting(false);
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
            onChange={handleChange}
            value={values.name}
            type="text"
            name="name"
            id="comment-author-name"
            placeholder="Name Surname"
            className={`${errors.name ? `input is-danger` : 'input'}`}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-user" />
          </span>

          {errors.name && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {errors.name && (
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
            onChange={handleChange}
            value={values.email}
            type="text"
            name="email"
            id="comment-author-email"
            placeholder="email@test.com"
            className={`${errors.email ? `input is-danger` : 'input'}`}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-envelope" />
          </span>

          {errors.email && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {errors.email && (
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
            onChange={handleChange}
            value={values.body}
            id="comment-body"
            name="body"
            placeholder="Type comment here"
            className={`${errors.body ? `textarea is-danger` : 'textarea'}`}
          />
        </div>

        {errors.body && (
          <p className="help is-danger" data-cy="ErrorMessage">
            Enter some text
          </p>
        )}
      </div>

      <div className="field is-grouped">
        <div className="control">
          <button
            type="submit"
            className={`${isSubmitting ? `button is-link is-loading` : `button is-link`}`}
          >
            Add
          </button>
        </div>

        <div className="control">
          <button
            onClick={handleClear}
            type="reset"
            className="button is-link is-light"
          >
            Clear
          </button>
        </div>
      </div>
    </form>
  );
};
