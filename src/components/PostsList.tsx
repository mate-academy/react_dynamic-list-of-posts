import React from 'react';
import { Post } from '../types/Post';
import PropTypes from 'prop-types';
import { postPropType } from '../types/postPropType';

type Props = {
  userPosts: Post[];
  onSelect: (post: Post | null) => void;
  currentPost: Post | null;
};

export const PostsList: React.FC<Props> = ({
  userPosts,
  onSelect,
  currentPost,
}) => (
  <div data-cy="PostsList">
    <p className="title">Posts:</p>

    <table className="table is-fullwidth is-striped is-hoverable is-narrow">
      <thead>
        <tr className="has-background-link-light">
          <th>#</th>
          <th>Title</th>
          {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
          <th> </th>
        </tr>
      </thead>

      <tbody>
        {userPosts.map(post => (
          <tr key={post.id} data-cy="Post">
            <td data-cy="PostId">{post.id}</td>

            <td data-cy="PostTitle">{post.title}</td>

            <td className="has-text-right is-vcentered">
              {currentPost?.id === post.id ? (
                <button
                  type="button"
                  data-cy="PostButton"
                  className="button is-link"
                  onClick={() => onSelect(null)}
                >
                  Close
                </button>
              ) : (
                <button
                  type="button"
                  data-cy="PostButton"
                  className="button is-link is-light"
                  onClick={() => onSelect(post)}
                >
                  Open
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

PostsList.propTypes = {
  userPosts: PropTypes.arrayOf(postPropType.isRequired).isRequired,
  onSelect: PropTypes.func.isRequired,
  currentPost: postPropType,
};
