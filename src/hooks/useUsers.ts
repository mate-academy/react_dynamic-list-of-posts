import { useEffect, useState } from 'react';
import { User } from '../types/User';
import { getUsers } from '../api/getUsers';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return users;
}
