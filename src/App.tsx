import classNames from 'classnames';

import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';

import { useEffect, useState } from 'react';
import { PostsList } from './components/PostsList';
import { PostDetails } from './components/PostDetails';
import { UserSelector } from './components/UserSelector';
import { Loader } from './components/Loader';
import { User } from './types/User';
import { Post } from './types/Post';
import { client } from './utils/fetchClient';

export const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPosts, setSelectedPosts] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');


  useEffect(() => {
    client.get<User[]>(`/users/`)
      .then(result => setUsers(result));
  }, []);

  useEffect(() => {
    if (!selectedUser) {
      return;
    }
    setIsLoading(true);
    setIsError(false);
    setErrorMessage('');
    client.get<Post[]>(`/posts?userId=${selectedUser.id}`)
      .then(result => setPosts(result))
      .catch(() => {
        setIsError(true)
        setErrorMessage('Something went wrong!')
      })
      .finally(() =>
        setIsLoading(false)
      )
  }, [selectedUser]);

  return (
    <main className="section">
      <div className="container">
        <div className="tile is-ancestor">
          <div className="tile is-parent">
            <div className="tile is-child box is-success">
              <div className="block" data-cy="MainContent">
                <UserSelector
                  users={users}
                  selectedUser={selectedUser}
                  setSelectedUser={(user) => {
                    setSelectedUser(user);
                    setIsLoading(true);
                    setSelectedPosts(null);
                  }}
                />
              </div>

              <div className="block" data-cy="Loader">
                {!selectedUser ? (
                  <p data-cy="NoSelectedUser">No user selected</p>
                ) :
                  <>
                    {
                      isLoading ? (
                        <Loader />
                      ) :
                        isError ? (
                          <div
                            className="notification is-danger"
                            data-cy="PostsLoadingError"
                          >
                            Something went wrong!
                          </div>
                        ) : (posts.length > 0) ? (
                          <PostsList
                            posts={posts}
                            selectedPosts={selectedPosts}
                            setSelectedPosts={setSelectedPosts}
                          />) :
                          <div className="notification is-warning" data-cy="NoPostsYet">
                            No posts yet
                          </div>
                    }
                  </>
                }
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
              `${selectedPosts ? `Sidebar--open` : ``}`,
            )}
          >
            <div className="tile is-child box is-success ">
              <PostDetails
                selectedPosts={selectedPosts}
                isError={isError}
                setIsError={setIsError}
                setErrorMessage={setErrorMessage}
              />
            </div>
          </div>
        </div>
      </div>
    </main >
  );
};
