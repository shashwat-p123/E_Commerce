import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Crucial for receiving HttpOnly Cookies during dev
});

// Optionally add interceptors for global logging or 401 handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Potentially clear auth store here, redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
