import api from "./client";

// The signed-in user
export async function getUserData() {
  const { data } = await api.get("/users/profile-data");
  return data.data;
}
