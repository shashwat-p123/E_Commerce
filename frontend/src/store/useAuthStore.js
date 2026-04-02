import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      loading: false,
      error: null,
      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const { data } = await api.post('/auth/login', { email, password });
          set({ user: data, loading: false });
          return { success: true };
        } catch (error) {
          set({ 
            error: error.response && error.response.data.message 
              ? error.response.data.message 
              : error.message,
            loading: false 
          });
          return { success: false };
        }
      },
      signup: async (name, email, password, phone) => {
        set({ loading: true, error: null });
        try {
          const { data } = await api.post('/auth/signup', { name, email, password, phone });
          set({ user: data, loading: false });
          return { success: true };
        } catch (error) {
          set({ 
            error: error.response?.data?.errors?.[0]?.msg || error.response?.data?.message || error.message,
            loading: false 
          });
          return { success: false };
        }
      },
      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch (error) {
          console.error('Logout API failed natively', error);
        } finally {
          set({ user: null });
        }
      },
      clearError: () => set({ error: null })
    }),
    {
      name: 'stitch-auth-storage',
    }
  )
);
