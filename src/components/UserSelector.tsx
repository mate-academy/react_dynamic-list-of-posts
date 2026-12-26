import React, { useState } from 'react';
import { User } from '../types/User';
import classNames from 'classnames';
import PropTypes from 'prop-types';

type Props = {
  users: User[];
  currentUser: User | null;
  onSelect: (user: User) => void;
};

export const UserSelector: React.FC<Props> = ({
  users,
  currentUser,
  onSelect,
}) => {
  const [dropdownActive, setDropdownActive] = useState(false);

  return (
    <>
      {dropdownActive && (
        <div
          aria-hidden="true"
          className="dropdown-backdrop"
          onClick={() => setDropdownActive(false)}
        />
      )}

      <div
        data-cy="UserSelector"
        className={classNames('dropdown', {
          'is-active': dropdownActive,
        })}
      >
        <div className="dropdown-trigger">
          <button
            type="button"
            className="button"
            aria-haspopup="true"
            aria-controls="dropdown-menu"
            aria-expanded={dropdownActive}
            onClick={() => {
              setDropdownActive(prev => !prev);
            }}
          >
            {!currentUser ? (
              <span>Choose a user</span>
            ) : (
              <span>{currentUser.name}</span>
            )}

            <span className="icon is-small">
              <i className="fas fa-angle-down" aria-hidden="true" />
            </span>
          </button>
        </div>

        <div className="dropdown-menu" id="dropdown-menu" role="menu">
          <div className="dropdown-content">
            {users.map(user => (
              <a
                key={user.id}
                href={`#user-${user.id}`}
                className={classNames('dropdown-item', {
                  'is-active': currentUser?.id === user.id,
                })}
                onClick={event => {
                  event.preventDefault();
                  onSelect(user);
                  setDropdownActive(false);
                }}
              >
                {user.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const userPropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
});

UserSelector.propTypes = {
  users: PropTypes.arrayOf(userPropType.isRequired).isRequired,
  currentUser: userPropType,
  onSelect: PropTypes.func.isRequired,
};
