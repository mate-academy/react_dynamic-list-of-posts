import PropTypes from 'prop-types';
import { useState } from 'react';
import { User } from '../types/User';

interface UserSelectorProps {
  users: User[];
  onSelect: (userId: number) => void;
  selectedUserId: number | null;
}

export const UserSelector = ({
  users,
  onSelect,
  selectedUserId,
}: UserSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleUserClick = (userId: number) => {
    onSelect(userId);
    setIsOpen(false);
  };

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };

  const handleBackdropClick = () => {
    setIsOpen(false);
  };

  const selectedUser = users.find(u => u.id === selectedUserId);

  return (
    <>
      {isOpen && (
        <div
          className="UserSelector__backdrop"
          onClick={handleBackdropClick}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10,
            background: 'transparent',
          }}
        />
      )}
      <div
        data-cy="UserSelector"
        className={`dropdown ${isOpen ? 'is-active' : ''}`}
        style={{ position: 'relative', zIndex: 20 }}
      >
        <div className="dropdown-trigger">
          <button
            type="button"
            className="button"
            aria-haspopup="true"
            aria-controls="dropdown-menu"
            onClick={handleButtonClick}
          >
            <span>{selectedUser ? selectedUser.name : 'Choose a user'}</span>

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
                className={`dropdown-item ${selectedUserId === user.id ? 'is-active' : ''}`}
                onClick={e => {
                  e.preventDefault();
                  handleUserClick(user.id);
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

UserSelector.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  onSelect: PropTypes.func.isRequired,
  selectedUserId: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.oneOf([null]),
  ]),
};
