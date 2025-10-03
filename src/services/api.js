import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE,
  withCredentials: true, // important so refresh cookie is sent
});

export default api;
