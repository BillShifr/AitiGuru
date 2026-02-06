import { create } from 'zustand';
import type { AuthResponse, UserData } from '../types';

interface AuthState {
  user: AuthResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: AuthResponse, rememberMe: boolean) => void;
  logout: () => void;
  checkAuth: () => void;
  registerLocalUser: (username: string, password: string, userData: UserData) => void;
  checkLocalAuth: (username: string, password: string) => AuthResponse | null;
}

const getLocalUsers = (): Map<string, { password: string; userData: UserData }> => {
  const stored = localStorage.getItem('localUsers');
  if (!stored) return new Map();
  try {
    const data = JSON.parse(stored);
    return new Map(Object.entries(data));
  } catch {
    return new Map();
  }
};

const saveLocalUser = (username: string, password: string, userData: UserData) => {
  const users = getLocalUsers();
  users.set(username.toLowerCase(), { password, userData });
  localStorage.setItem('localUsers', JSON.stringify(Object.fromEntries(users)));
};

const initializeAuth = (): { user: AuthResponse | null; isAuthenticated: boolean } => {
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr) as AuthResponse;
      return { user, isAuthenticated: true };
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      return { user: null, isAuthenticated: false };
    }
  }
  return { user: null, isAuthenticated: false };
};

const initialAuth = initializeAuth();

export const useAuthStore = create<AuthState>((set) => ({
  user: initialAuth.user,
  isAuthenticated: initialAuth.isAuthenticated,
  isLoading: false,
  login: (user: AuthResponse, rememberMe: boolean) => {
    if (rememberMe) {
      localStorage.setItem('token', user.token);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('rememberMe', 'true');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
    } else {
      sessionStorage.setItem('token', user.token);
      sessionStorage.setItem('user', JSON.stringify(user));
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('rememberMe');
    }
    set({ user, isAuthenticated: true, isLoading: false });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
  checkAuth: () => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as AuthResponse;
        set({ user, isAuthenticated: true, isLoading: false });
      } catch {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } else {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
  registerLocalUser: (username: string, password: string, userData: UserData) => {
    saveLocalUser(username, password, userData);
  },
  checkLocalAuth: (username: string, password: string): AuthResponse | null => {
    const users = getLocalUsers();
    const user = users.get(username.toLowerCase());
    if (user && user.password === password) {
      return {
        id: user.userData.id || Date.now(),
        username: user.userData.username || username,
        email: user.userData.email || '',
        firstName: user.userData.firstName || '',
        lastName: user.userData.lastName || '',
        gender: user.userData.gender || '',
        image: user.userData.image || '',
        token: `local_token_${Date.now()}_${username}`,
        refreshToken: `local_refresh_${Date.now()}_${username}`,
      };
    }
    return null;
  },
}));
