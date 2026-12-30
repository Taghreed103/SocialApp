import api from "./client";

export async function loginFun(dataForm) {
  const { data } = await api.post("/users/signin", dataForm);
  return data;
}
