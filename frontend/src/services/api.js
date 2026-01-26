import axios from 'axios';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Cake API
export const cakeAPI = {
  getAll: (params) => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:34',message:'cakeAPI.getAll called',data:{params:params},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'2'})}).catch(()=>{});
    // #endregion
    const result = api.get('/cakes', { params });
    result.then(
      (res) => {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:34',message:'cakeAPI.getAll success',data:{status:res.status,dataType:typeof res.data,isArray:Array.isArray(res.data),dataLength:Array.isArray(res.data)?res.data.length:null,firstItem:Array.isArray(res.data)&&res.data.length>0?res.data[0]:null},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'3'})}).catch(()=>{});
        // #endregion
      },
      (err) => {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:34',message:'cakeAPI.getAll error',data:{error:err.message,status:err.response?.status,responseData:err.response?.data},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'1'})}).catch(()=>{});
        // #endregion
      }
    );
    return result;
  },
  getById: (id) => api.get(`/cakes/${id}`),
  search: (keyword) => api.get('/cakes/search', { params: { keyword } }),
  getByCategory: (categoryId) => api.get(`/cakes/category/${categoryId}`),
};

// Category API
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
};

// Theme API
export const themeAPI = {
  getAll: () => api.get('/themes'),
  getById: (id) => api.get(`/themes/${id}`),
};

// Order API
export const orderAPI = {
  create: (orderData) => api.post('/orders/create', orderData),
  getMyOrders: () => api.get('/orders/customer/my-orders'),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, null, { params: { status } }),
};

// Admin API
export const adminAPI = {
  // Cakes
  createCake: (cake) => api.post('/admin/cakes', cake),
  updateCake: (id, cake) => api.put(`/admin/cakes/${id}`, cake),
  deleteCake: (id) => api.delete(`/admin/cakes/${id}`),
  
  // Categories
  createCategory: (category) => api.post('/admin/categories', category),
  updateCategory: (id, category) => api.put(`/admin/categories/${id}`, category),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),
  
  // Orders
  getAllOrders: () => api.get('/admin/orders'),
  getOrderById: (id) => api.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/admin/orders/${id}/status`, null, { params: { status } }),
  
  // Users
  getAllUsers: () => api.get('/admin/users'),
  getAllCustomers: () => api.get('/admin/users/customers'),
  
  // Themes
  createTheme: (theme) => api.post('/themes', theme),
  updateTheme: (id, theme) => api.put(`/themes/${id}`, theme),
  deleteTheme: (id) => api.delete(`/themes/${id}`),
};

export default api;


