import api from "../client";

export async function getComments(postId) {
  const { data } = await api.get(`/posts/${postId}/comments`);
  return data.data;
}
