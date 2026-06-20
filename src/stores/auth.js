import { defineStore } from 'pinia';
import api from '@/composables/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthChecked: false,
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async checkAuth() {
      try {
        const response = await api.get('/api/user');
        this.user = response.data;
      } catch (error) {
        this.user = null;
      } finally {
        this.isAuthChecked = true;
      }
    },
    async clearAuth() {
      this.user = null;
      this.isAuthChecked = false;
    },
  },
  
});