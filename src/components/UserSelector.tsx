import React, { useEffect, useRef, useState } from 'react';
import { User } from '../types/User';
import { event } from 'cypress/types/jquery';

type Props = {
  users: User[];
  selectedUser: User | null;
  setSelectedUser: (setSelectedUser: User | null) => void;
}

export const UserSelector: React.FC<Props> = ({
  users, selectedUser, setSelectedUser
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (!inputRef.current?.contains(event.target as Node)) {
      setIsOpen(false);
      return;
    }
  };

  useEffect(() => {
    document.addEventListener('click',
      handleClickOutside
    );

    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const onSelect = (user: User) => {
    setSelectedUser(user);
    setIsOpen(false);
  };

  return (
    <div
      ref={inputRef}
      data-cy="UserSelector"
      className={`${isOpen ? `dropdown is-active` : 'dropdown'}`}
    >
      <div className="dropdown-trigger">
        <button
          type="button"
          className="button"
          aria-haspopup="true"
          aria-controls="dropdown-menu"
          onClick={() => {
            setIsOpen(previous => !previous)
          }}
        >
          {selectedUser?.name ?? (
            <span>Choose a user</span>
          )}

          <span className="icon is-small">
            <i className="fas fa-angle-down" aria-hidden="true" />
          </span>
        </button>
      </div>

      <div className="dropdown-menu" id="dropdown-menu" role="menu">
        <div className="dropdown-content">
          {users.map(user =>
            <a
              key={user.id}
              href="#user-1"
              className={`${selectedUser?.id === user.id
                ? `dropdown-item is-active` : 'dropdown-item'}`}
              onClick={(event) => {
                event.preventDefault();
                onSelect(user);
              }}
            >
              {user.name}
            </a>
          )}
        </div>
      </div>
    </div >
  );
};
