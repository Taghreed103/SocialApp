import api from "../client";

export async function createComment({ content, post }) {
  const formData = new FormData();
  formData.append("content", content);
  const { data } = await api.post(`/posts/${post}/comments`, formData);
  return data.data;
}
