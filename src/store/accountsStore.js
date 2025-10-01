import { create } from 'zustand';
import { POSTIZ_CONFIG } from '@/lib/config';

export const useAccountsStore = create((set, get) => ({
  accounts: [],
  isLoading: false,
  error: null,

  getAccounts: async () => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`${POSTIZ_CONFIG.url}/api/integrations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Hesaplar yüklenemedi');
      }
  
      set({ 
        accounts: data,
        isLoading: false,
        error: null,
      });
  
      return { success: true, data };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  addAccount: async (accountData) => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`${POSTIZ_CONFIG.url}/api/integrations`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(accountData),
        credentials: 'include',
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Hesap eklenemedi');
      }
  
      await get().getAccounts();
      set({ isLoading: false, error: null });
  
      return { success: true, data };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  deleteAccount: async (accountId) => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`${POSTIZ_CONFIG.url}/api/integrations/${accountId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });
  
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Hesap silinemedi');
      }
  
      await get().getAccounts();
      set({ isLoading: false, error: null });
      return { success: true };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  getConnectedAccounts: () => {
    return get().accounts.filter(account => account.status === 'connected');
  }
}));