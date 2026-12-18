import React from 'react';
import { Post } from '../types/Post';

type Props = {
  posts: Post[];
  selectedPosts: Post | null;
  setSelectedPosts: React.Dispatch<React.SetStateAction<Post | null>>;
}

export const PostsList: React.FC<Props> = ({
  posts, selectedPosts, setSelectedPosts
}) => {

  const postSelect = (post: Post) => {
    setSelectedPosts(selectedPosts => selectedPosts?.id === post?.id ? null: post);
  };

  return (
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
          {posts.map(post =>
            <tr
              key={post.id}
              data-cy="Post">
              <td data-cy="PostId">{post.id}</td>

              <td data-cy="PostTitle">
                {post.title}
              </td>

              <td className="has-text-right is-vcentered">
                <button
                  type="button"
                  data-cy="PostButton"
                  className={`${selectedPosts?.id !== post.id
                    ? `button is-link is-light` : `button is-link`}`}
                  onClick={() => postSelect(post)}
                >
                  {selectedPosts?.id !== post.id ? (
                    'Open'
                  ) : 'Close'}
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div >
  );
};
