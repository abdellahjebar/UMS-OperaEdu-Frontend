import axios, { AxiosError } from 'axios';
import type { ErrorResponse } from '../types';

const getBaseUrl = (): string => {
  if (import.meta.env.DEV) {
    return 'http://localhost:5263/api';
  }
  
  // Extract subdomain from hostname for multi-tenant
  const hostname = window.location.hostname;
  const parts = hostname.split('.');
  const subdomain = parts.length >= 3 ? parts[0] : 'testuniversity';
  
  return `https://${subdomain}.yourdomain.com/api`;
};

const getTenantHost = (): string => {
  if (import.meta.env.DEV) {
    return 'testuniversity.localhost:5263';
  }
  
  return window.location.host;
};

export const apiClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token and Host header
apiClient.interceptors.request.use((config) => {
  // Add JWT token
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Add Host header for multi-tenant
  config.headers.Host = getTenantHost();
  
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorResponse>) => {
    if (error.response?.status === 401) {
      // Clear auth and redirect to login
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error.response?.data || error);
  }
);
