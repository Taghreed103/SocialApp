import api from "../client";

export async function getPostDetails(postId) {
  const { data } = await api.get(`/posts/${postId}`);
  return data.data;
}
