import { create } from 'zustand';
import type { AuthResponse } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  user: {
    userId: string;
    email: string;
    fullName: string;
    userType: string;
    roles: string[];
  } | null;
  token: string | null;
  login: (authData: AuthResponse) => void;
  logout: () => void;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: !!localStorage.getItem('accessToken'),
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('accessToken'),
  
  login: (authData: AuthResponse) => {
    localStorage.setItem('accessToken', authData.accessToken);
    const user = {
      userId: authData.userId,
      email: authData.email,
      fullName: authData.fullName,
      userType: authData.userType,
      roles: authData.roles,
    };
    localStorage.setItem('user', JSON.stringify(user));
    
    set({
      isAuthenticated: true,
      user,
      token: authData.accessToken,
    });
  },
  
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    set({
      isAuthenticated: false,
      user: null,
      token: null,
    });
  },
  
  hasRole: (role: string) => {
    const { user } = get();
    return user?.roles.includes(role) || false;
  },
  
  hasAnyRole: (roles: string[]) => {
    const { user } = get();
    return roles.some(role => user?.roles.includes(role)) || false;
  },
}));
