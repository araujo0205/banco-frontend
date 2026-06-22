import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthChecked: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    balance: (state) => state.user?.balance || 0,
  },

  actions: {
    async checkAuth() {
      try {
        const response = await api.get('/user')
        this.user = response.data
      } catch (error) {
        this.user = null
      } finally {
        this.isAuthChecked = true
      }
    },
    async clearAuth() {
      this.user = null
      this.isAuthChecked = false
    },
  },
})
