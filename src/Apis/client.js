import axios from "axios";

// Every request goes through this one client, so the server address lives in one place.
const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
  timeout: 15000, // show an error instead of an endless spinner
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A message we can always show, even when the server doesn't answer at all.
export function errorMessage(err) {
  if (err?.response) {
    return err.response.data?.message || `Something went wrong (${err.response.status})`;
  }
  return "Can't reach the server right now. Check your connection and try again.";
}

export default api;
