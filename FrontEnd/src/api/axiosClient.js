import axios from 'axios';

// Spring Boot Microservices API Gateway or direct endpoint URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request Interceptor: Attach JWT Token from localStorage
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cryptoarena_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 Unauthorized and auto-logout
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('cryptoarena_jwt_token');
      localStorage.removeItem('cryptoarena_user');
      // Dispatch custom event for auth state sync
      window.dispatchEvent(new Event('cryptoarena_auth_expired'));
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
