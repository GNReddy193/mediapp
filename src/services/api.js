import axios from 'axios';

// API Base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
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

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/me', data)
};

// Medicine API
export const medicineAPI = {
  getAll: () => api.get('/medicines'),
  create: (data) => api.post('/medicines', data),
  update: (id, data) => api.put(`/medicines/${id}`, data),
  delete: (id) => api.delete(`/medicines/${id}`)
};

// Reminder API
export const reminderAPI = {
  getAll: () => api.get('/reminders'),
  create: (data) => api.post('/reminders', data),
  update: (id, data) => api.put(`/reminders/${id}`, data),
  delete: (id) => api.delete(`/reminders/${id}`)
};

// Adherence API
export const adherenceAPI = {
  getHistory: (params) => api.get('/adherence', { params }),
  recordAdherence: (data) => api.post('/adherence', data),
  getStats: (days = 7) => api.get('/adherence/stats', { params: { days } })
};

// Caregiver API
export const caregiverAPI = {
  sendInvite: (data) => api.post('/caregivers/invite', data),
  getInvites: () => api.get('/caregivers/invites'),
  resendInvite: (id) => api.post(`/caregivers/invites/${id}/resend`),
  cancelInvite: (id) => api.delete(`/caregivers/invites/${id}`),
  getCaregivers: () => api.get('/caregivers')
};

// Upload API
export const uploadAPI = {
  uploadPrescription: (file) => {
    const formData = new FormData();
    formData.append('prescription', file);
    return api.post('/upload/prescription', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  deletePrescription: (filename) => api.delete(`/upload/prescription/${filename}`)
};

// Notification API
export const notificationAPI = {
  subscribe: (subscription) => api.post('/notifications/subscribe', subscription),
  unsubscribe: (endpoint) => api.delete('/notifications/unsubscribe', { data: { endpoint } }),
  sendTest: () => api.post('/notifications/test'),
  getSubscriptions: () => api.get('/notifications/subscriptions')
};

export default api;
