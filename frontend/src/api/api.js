import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Enable sending cookies with requests
});

// No need for request interceptor - cookies are sent automatically

export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const logoutUser = () => api.post('/auth/logout');
export const getCurrentUser = () => api.get('/auth/me');
export const executeCode = (data) => api.post('/execute', data);
export const getExecutionHistory = () => api.get('/execute/history');
export const getExecutionById = (id) => api.get(`/execute/${id}`); 
