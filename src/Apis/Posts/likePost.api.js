import api from "../client";

// Likes the post, or removes the like if it was already there
export async function likePost(postId) {
  const { data } = await api.put(`/posts/${postId}/like`);
  return data.data;
}
