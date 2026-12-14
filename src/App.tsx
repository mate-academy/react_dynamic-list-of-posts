import classNames from 'classnames';
import { useState, useEffect } from 'react';

import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';
import { User } from './types/User';
import { Post } from './types/Post';
import { getUsers } from './api/usersApi';
import { getUserPosts } from './api/postAPI';

import { PostsList } from './components/PostsList';
import { PostDetails } from './components/PostDetails';
import { UserSelector } from './components/UserSelector';
import { Loader } from './components/Loader';

export const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [usersError, setUsersError] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isPostLoading, setIsPostLoading] = useState(false);
  const [postError, setPostError] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => {
        setUsersError('Unable to load users');
      });
  }, []);

  useEffect(() => {
    if (!selectedUser) {
      return;
    }

    let isCurrent = true;

    setSelectedPost(null);
    setIsPostLoading(true);
    setPostError('');
    setPosts([]);
    getUserPosts(selectedUser.id)
      .then(loadedPosts => {
        if (isCurrent) {
          setPosts(loadedPosts);
        }
      })
      .catch(() => {
        if (isCurrent) {
          setPostError('Something went wrong!');
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsPostLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [selectedUser]);

  const handleSelectUser = (user: User) => {
    if (user.id === selectedUser?.id) {
      return;
    }

    setPosts([]);
    setSelectedPost(null);
    setPostError('');
    setIsPostLoading(true);
    setSelectedUser(user);
  };

  return (
    <main className="section">
      <div className="container">
        <div className="tile is-ancestor">
          <div className="tile is-parent">
            <div className="tile is-child box is-success">
              <div className="block">
                <UserSelector
                  users={users}
                  onSelect={handleSelectUser}
                  selectedUser={selectedUser}
                />
                {usersError && <p className="help is-danger">{usersError}</p>}
              </div>

              <div className="block" data-cy="MainContent">
                {!selectedUser ? (
                  <p data-cy="NoSelectedUser">No user selected</p>
                ) : (
                  <>
                    {isPostLoading && <Loader />}
                    {!isPostLoading && postError && (
                      <div
                        className="notification is-danger"
                        data-cy="PostsLoadingError"
                      >
                        {postError}
                      </div>
                    )}
                    {!isPostLoading && !postError && posts.length === 0 && (
                      <div
                        className="notification is-warning"
                        data-cy="NoPostsYet"
                      >
                        No posts yet
                      </div>
                    )}
                    {!isPostLoading && !postError && posts.length > 0 && (
                      <PostsList
                        posts={posts}
                        onSelect={setSelectedPost}
                        selectedPost={selectedPost}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          <div
            data-cy="Sidebar"
            className={classNames(
              'tile',
              'is-parent',
              'is-8-desktop',
              'Sidebar',
              {
                'Sidebar--open': selectedPost !== null,
              },
            )}
          >
            <div className="tile is-child box is-success ">
              {selectedPost && (
                <PostDetails key={selectedPost.id} post={selectedPost} />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
