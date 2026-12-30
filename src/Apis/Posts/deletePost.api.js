import api from "../client";

export async function DeletePost(postId) {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
}
