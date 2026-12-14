import React, { useState } from 'react';
import { User } from '../types/User';
import classNames from 'classnames';
import PropTypes from 'prop-types';

type Props = {
  users: User[];
  onSelect: (user: User) => void;
  selectedUser: User | null;
};

export const UserSelector: React.FC<Props> = ({
  users,
  onSelect,
  selectedUser,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      data-cy="UserSelector"
      className={classNames('dropdown', { 'is-active': isOpen })}
    >
      {isOpen && (
        <button
          type="button"
          className="dropdown-backdrop"
          aria-label="Close user selector"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="dropdown-trigger">
        <button
          type="button"
          className="button"
          aria-haspopup="true"
          aria-controls="dropdown-menu"
          onClick={() => setIsOpen(currentIsOpen => !currentIsOpen)}
        >
          <span>{selectedUser ? selectedUser.name : 'Choose a user'}</span>

          <span className="icon is-small">
            <i className="fas fa-angle-down" aria-hidden="true" />
          </span>
        </button>
      </div>

      <div className="dropdown-menu" id="dropdown-menu" role="menu">
        <div className="dropdown-content">
          {users.map(user => {
            return (
              <a
                key={user.id}
                href={`#user-${user.id}`}
                className={classNames('dropdown-item', {
                  'is-active': selectedUser?.id === user.id,
                })}
                onClick={e => {
                  e.preventDefault();
                  onSelect(user);
                  setIsOpen(false);
                }}
              >
                {user.name}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const userShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
});

UserSelector.propTypes = {
  users: PropTypes.arrayOf(userShape.isRequired).isRequired,
  onSelect: PropTypes.func.isRequired,
  selectedUser: userShape,
};
