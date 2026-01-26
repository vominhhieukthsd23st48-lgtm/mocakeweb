import axios from 'axios';

/**
 * BASE URL:
 * - Local: http://localhost:8080
 * - Render: https://<backend-name>.onrender.com
 * (không có /api ở đây để tránh lỗi ghép URL)
 */
const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// =======================
// REQUEST INTERCEPTOR
// =======================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =======================
// AUTH API
// =======================
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// =======================
// CAKE API
// =======================
export const cakeAPI = {
  getAll: (params) => api.get('/cakes', { params }),
  getById: (id) => api.get(`/cakes/${id}`),
  search: (keyword) =>
    api.get('/cakes/search', { params: { keyword } }),
  getByCategory: (categoryId) =>
    api.get(`/cakes/category/${categoryId}`),
};

// =======================
// CATEGORY API
// =======================
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
};

// =======================
// THEME API
// =======================
export const themeAPI = {
  getAll: () => api.get('/themes'),
  getById: (id) => api.get(`/themes/${id}`),
};

// =======================
// ORDER API
// =======================
export const orderAPI = {
  create: (orderData) => api.post('/orders/create', orderData),
  getMyOrders: () => api.get('/orders/customer/my-orders'),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status) =>
    api.put(`/orders/${id}/status`, null, {
      params: { status },
    }),
};

// =======================
// ADMIN API
// =======================
export const adminAPI = {
  // Cakes
  createCake: (cake) => api.post('/admin/cakes', cake),
  updateCake: (id, cake) =>
    api.put(`/admin/cakes/${id}`, cake),
  deleteCake: (id) =>
    api.delete(`/admin/cakes/${id}`),

  // Categories
  createCategory: (category) =>
    api.post('/admin/categories', category),
  updateCategory: (id, category) =>
    api.put(`/admin/categories/${id}`, category),
  deleteCategory: (id) =>
    api.delete(`/admin/categories/${id}`),

  // Orders
  getAllOrders: () => api.get('/admin/orders'),
  getOrderById: (id) =>
    api.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) =>
    api.put(`/admin/orders/${id}/status`, null, {
      params: { status },
    }),

  // Users
  getAllUsers: () => api.get('/admin/users'),
  getAllCustomers: () =>
    api.get('/admin/users/customers'),

  // Themes
  createTheme: (theme) => api.post('/themes', theme),
  updateTheme: (id, theme) =>
    api.put(`/themes/${id}`, theme),
  deleteTheme: (id) =>
    api.delete(`/themes/${id}`),
};

export default api;
