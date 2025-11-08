// frontend/src/api.js
import axios from "axios";

// Use Vite environment variable format
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://ayusha.vercel.app/api",
  timeout: 10000,
});

export default API;
