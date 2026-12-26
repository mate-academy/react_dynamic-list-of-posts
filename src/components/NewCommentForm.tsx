import classNames from 'classnames';
import React from 'react';
import { CommentData } from '../types/Comment';
import { useCommentForm } from '../hooks/useCommentForm';
import { ErrorMessage } from '../types/ErrorMessage';
import PropTypes from 'prop-types';

type Props = {
  isAddingComment: boolean;
  onAdd: (newComment: CommentData) => Promise<boolean>;
  addCommentError: ErrorMessage;
};

export const NewCommentForm: React.FC<Props> = ({
  isAddingComment,
  onAdd,
  addCommentError,
}) => {
  const { formData, formErrors, handleSubmit, handleChange, handleClear } =
    useCommentForm(onAdd);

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
            value={formData.name}
            id="comment-author-name"
            placeholder="Name Surname"
            className={classNames('input', {
              'is-danger': formErrors.name,
            })}
            onChange={event => handleChange('name', event.target.value)}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-user" />
          </span>

          {formErrors.name && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {formErrors.name && (
          <p className="help is-danger" data-cy="ErrorMessage">
            {formErrors.name}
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
            value={formData.email}
            id="comment-author-email"
            placeholder="email@test.com"
            className={classNames('input', {
              'is-danger': formErrors.email,
            })}
            onChange={event => handleChange('email', event.target.value)}
          />

          <span className="icon is-small is-left">
            <i className="fas fa-envelope" />
          </span>

          {formErrors.email && (
            <span
              className="icon is-small is-right has-text-danger"
              data-cy="ErrorIcon"
            >
              <i className="fas fa-exclamation-triangle" />
            </span>
          )}
        </div>

        {formErrors.email && (
          <p className="help is-danger" data-cy="ErrorMessage">
            {formErrors.email}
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
            value={formData.body}
            placeholder="Type comment here"
            className={classNames('textarea', {
              'is-danger': formErrors.body,
            })}
            onChange={event => handleChange('body', event.target.value)}
          />
        </div>

        {formErrors.body && (
          <p className="help is-danger" data-cy="ErrorMessage">
            {formErrors.body}
          </p>
        )}
      </div>

      <div className="field is-grouped">
        <div className="control">
          <button
            type="submit"
            className={classNames('button', 'is-link', {
              'is-loading': isAddingComment,
            })}
          >
            Add
          </button>
        </div>

        <div className="control">
          {/* eslint-disable-next-line react/button-has-type */}
          <button
            type="reset"
            className="button is-link is-light"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </div>

      {addCommentError && (
        <div className="notification is-danger is-light mt-4">
          <p>{addCommentError}</p>

          <button type="submit" className="button is-danger is-small mt-3">
            Retry
          </button>
        </div>
      )}
    </form>
  );
};

NewCommentForm.propTypes = {
  isAddingComment: PropTypes.bool.isRequired,
  onAdd: PropTypes.func.isRequired,
  addCommentError: PropTypes.oneOf(Object.values(ErrorMessage)).isRequired,
};
