import { defineStore } from 'pinia'
export const useBalanceStore = defineStore('balance', {
  state: () => ({
    balance: 0,
  }),

  getters: {
    balance: (state) => state.balance,
  },

  actions: {
    setBalance(newBalance) {
      this.balance = newBalance
    },
  },
})