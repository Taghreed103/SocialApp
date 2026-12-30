import api from "../client";

export async function createPost(formData) {
  const { data } = await api.post("/posts", formData);
  return data.data.post;
}
