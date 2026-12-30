import api from "../client";

export async function getPosts() {
  const { data } = await api.get("/posts");
  return data.data;
}

export async function getUserPosts(userId) {
  const { data } = await api.get("/posts", { params: { user: userId } });
  return data.data;
}
