import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 30000,
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('iw_token');
      localStorage.removeItem('iw_user');
      window.location.href = '/auth';
    }
    return Promise.reject(err);
  }
);

export default api;
