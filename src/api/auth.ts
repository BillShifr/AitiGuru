import axios from 'axios';
import type { AuthResponse, LoginCredentials, RegisterCredentials } from '../types';

const API_BASE_URL = 'https://dummyjson.com';

const publicClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const requestBody: { username: string; password: string; expiresInMins?: number } = {
      username: credentials.username.trim(),
      password: credentials.password.trim(),
    };

    if (credentials.expiresInMins !== undefined && credentials.expiresInMins > 0) {
      requestBody.expiresInMins = credentials.expiresInMins;
    }

    const response = await publicClient.post<AuthResponse>('/auth/login', requestBody);
    return response.data;
  },
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await publicClient.post<AuthResponse>('/users/add', credentials);
    return response.data;
  },
};
