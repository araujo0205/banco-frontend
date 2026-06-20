import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/saque',
      name: 'withdraw',
      component: () => import('../views/WithdrawView.vue'),
    },
    {
      path: '/deposito',
      name: 'deposit',
      component: () => import('../views/DepositView.vue'),
    },
    {
      path: '/transacoes',
      name: 'transactions',
      component: () => import('../views/TransactionsView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
  ],
})

export default router
