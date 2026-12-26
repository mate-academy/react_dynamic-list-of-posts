import { client } from '../utils/fetchClient';
import { Post } from '../types/Post';

export const getPosts = (userId: Post['userId']) => {
  return client.get<Post[]>(`/posts?userId=${userId}`);
};
