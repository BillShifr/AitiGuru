import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const url = config.url || '';
  const isPublicEndpoint = url.includes('/auth/login') || url.includes('/auth/register');

  if (isPublicEndpoint) {
    delete config.headers.Authorization;
  } else {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
