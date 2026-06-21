import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true, title: 'Dashboard' },
    },
    {
      path: '/saque',
      name: 'withdraw',
      component: () => import('../views/WithdrawView.vue'),
      meta: { requiresAuth: true, title: 'Saque' },
    },
    {
      path: '/deposito',
      name: 'deposit',
      component: () => import('../views/DepositView.vue'),
      meta: { requiresAuth: true, title: 'Depósito' },
    },
    {
      path: '/transacoes',
      name: 'transactions',
      component: () => import('../views/TransactionsView.vue'),
      meta: { requiresAuth: true, title: 'Transações' },
    },
  ],
})

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore()
  if (!authStore.isAuthChecked) {
    await authStore.checkAuth()
  }

  const isAuthRequired = to.matched.some((record) => record.meta.requiresAuth)

  if (isAuthRequired && !authStore.isAuthenticated) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }

  if (to.name === 'login' && authStore.isAuthenticated) {
    return { name: 'home' }
  }
})

export default router
