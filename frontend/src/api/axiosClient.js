import axios from 'axios';

// Base URL comes from environment — never hard-coded.
// .env.development -> http://localhost:5000/api (React dev server + local API)
// .env.production  -> /api (same-origin, API and React served from one Docker container)
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach JWT token (if present) to every outgoing request.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the API ever returns 401, clear the stale token so the UI can
// prompt the admin to log in again instead of silently failing.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
