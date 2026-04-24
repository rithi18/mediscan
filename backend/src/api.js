import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// OPTIONAL (for auth later)
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});