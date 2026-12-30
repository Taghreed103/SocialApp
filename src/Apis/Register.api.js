import api from "./client";

export async function addUser(dataForm) {
  const { data } = await api.post("/users/signup", dataForm);
  return data;
}
