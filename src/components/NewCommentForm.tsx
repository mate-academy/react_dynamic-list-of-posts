import React, { useState } from 'react';
import { client } from '../utils/fetchClient';
import { Comment } from '../types/Comment';

type Props = {
  onCommentCreated: (onCommentCreated: Comment) => void;
  isError: boolean;
  setIsError: (setIsError: boolean) => void;
  setErrorMessage: (setErrorMessage: string) => void;
  postId: number | undefined;
}

export const NewCommentForm: React.FC<Props> = ({
  onCommentCreated, setIsError, setErrorMessage, postId, isError
}) => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    body: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmit, setHasSubmit] = useState(false);

  const handleClear = (event: React.MouseEvent) => {
    event.preventDefault();
    setValues({
      name: '',
      email: '',
      body: '',
    });
    setHasSubmit(false);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    event.preventDefault();
    const { name, value } = event.currentTarget;
    setValues(previous => ({ ...previous, [name]: value }))
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setHasSubmit(true);

    if (!values.body || !values.email || !values.name) {
      return;
    }

    setIsSubmitting(true);

    client.post<Comment>(`/comments/`,
      {
        name: values.name,
        email: values.email,
        body: values.body,
        postId: postId,
      })
      .then(result => {
        setValues(previous => ({ ...previous, body: '' }));
        onCommentCreated(result);
      })
      .catch(() => {
        setIsError(true)
        setErrorMessage('Something went wrong')
      })
      .finally(() => {
        setIsSubmitting(false);
        setHasSubmit(false);
      })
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
            className={`${(hasSubmit && !values.name) ? `input is-danger` : 'input'}`}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-user" />
          </span>

          {(hasSubmit && !values.name) &&
            (<span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>)}
        </div>

        {(hasSubmit && !values.name) && (<p className="help is-danger" data-cy="ErrorMessage">
          Name is required
        </p>)}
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
            className={`${(hasSubmit && !values.email) ? `input is-danger` : 'input'}`}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-envelope" />
          </span>

          {(hasSubmit && !values.email) && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {(hasSubmit && !values.email) && (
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
            className={`${(hasSubmit && !values.body) ? `textarea is-danger` : 'textarea'}`}
          />
        </div>

        {(hasSubmit && !values.body) && (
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
            // 
            onClick={handleSubmit}
          >
            Add
          </button>
        </div>

        <div className="control">
          <button
            onClick={handleClear}
            type="button"
            className="button is-link is-light"
          >
            Clear
          </button>
        </div>
      </div>
    </form>
  );
};
