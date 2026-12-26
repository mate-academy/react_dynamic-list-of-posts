import { client } from '../utils/fetchClient';
import { Comment } from '../types/Comment';

export const getComments = (postId: Comment['postId']) => {
  return client.get<Comment[]>(`/comments?postId=${postId}`);
};

export const addComment = ({
  postId,
  name,
  email,
  body,
}: Omit<Comment, 'id'>) => {
  return client.post<Comment>(`/comments`, {
    postId,
    name,
    email,
    body,
  });
};

export const deleteComment = (id: Comment['id']) => {
  return client.delete(`/comments/${id}`);
};
