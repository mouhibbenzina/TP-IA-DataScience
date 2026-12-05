import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  me: () => api.get('/auth/me'),
};

export const menuAPI = {
  getAll: (params) => api.get('/menus', { params }),
  getById: (id) => api.get(`/menus/${id}`),
  create: (data) => api.post('/menus', data),
  update: (id, data) => api.put(`/menus/${id}`, data),
  delete: (id) => api.delete(`/menus/${id}`),
  getToday: () => api.get('/menus/today'),
  getWeek: () => api.get('/menus/week'),
};

export const reservationAPI = {
  getAll: (params) => api.get('/reservations', { params }),
  getMine: () => api.get('/reservations/mine'),
  create: (data) => api.post('/reservations', data),
  cancel: (id) => api.patch(`/reservations/${id}/cancel`),
  validate: (qrToken) => api.post('/reservations/validate', { qrToken }),
  getById: (id) => api.get(`/reservations/${id}`),
};

export const userAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  toggleActive: (id) => api.patch(`/users/${id}/toggle-active`),
  recharge: (id, data) => api.post(`/users/${id}/recharge`, data),
  getTransactions: (id) => api.get(`/users/${id}/transactions`),
  myTransactions: () => api.get('/users/me/transactions'),
  myBalance: () => api.get('/users/me/balance'),
};

export const statsAPI = {
  dashboard: () => api.get('/stats/dashboard'),
  frequency: (params) => api.get('/stats/frequency', { params }),
};

export default api;
