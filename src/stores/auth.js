import { defineStore } from 'pinia'
import api from '@/services/api'
import { getUser } from '@/composables/User'
import { useBalanceStore } from './Balance'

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
        const response = await getUser()
        this.user = {
          id: response.id,
          name: response.name,
          email: response.email,
        }

        const balanceStore = useBalanceStore()

        console.log('User balance from auth store:', response.account.balance)
        balanceStore.setBalance(response.account.balance)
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
