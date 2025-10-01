import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { POSTIZ_CONFIG } from '@/lib/config';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        try {
          set({ isLoading: true, error: null });
      
          const response = await fetch(`${POSTIZ_CONFIG.url}/api/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
            credentials: 'include',
          });
      
          const data = await response.json();
      
          if (!response.ok) {
            throw new Error(data.message || 'Giriş başarısız');
          }
      
          if (data.token) {
            localStorage.setItem('auth_token', data.token);
          }
      
          set({ 
            user: data.user || { email, name: data.name },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
      
          return { success: true, data };
        } catch (error) {
          set({ 
            error: error.message,
            isLoading: false,
            isAuthenticated: false,
          });
          return { success: false, error: error.message };
        }
      },

      register: async (name, email, password) => {
        try {
          set({ isLoading: true, error: null });
          const response = await fetch(`${POSTIZ_CONFIG.url}/api/auth/register`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
            credentials: 'include',
          });
      
          const data = await response.json();
      
          if (!response.ok) {
            throw new Error(data.message || 'Kayıt başarısız');
          }
      
          if (data.token) {
            localStorage.setItem('auth_token', data.token);
          }
      
          set({
            user: data.user || { name, email },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
      
          return { success: true, data };
        } catch (error) {
          set({
            error: error.message,
            isLoading: false,
            isAuthenticated: false,
          });
          return { success: false, error: error.message };
        }
      },

      logout: () => {
        localStorage.removeItem('auth_token');
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false 
        });
      },

      updateUser: (userData) => {
        set(state => ({
          user: { ...state.user, ...userData }
        }));
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);