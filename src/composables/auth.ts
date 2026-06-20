import api from './api'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

export function useAuth() {
  const csrf = async () => {
    await api.get('/sanctum/csrf-cookie')
  }

  const login = async (email: string, password: string) => {
    return new Promise(async (resolve, reject) => {
      try {
        await csrf()
        await api.post('/login', { email, password })
        await authStore.checkAuth()
        resolve(true)
      } catch (error) {
        console.error('Login failed:', error)
        reject(error)
      }
    })
  }

  const register = async (
    name: string,
    email: string,
    password: string,
    passwordConfirmation: string,
  ) => {
    await csrf()
    await api.post('/register', {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    })
  }

  const logout = async () => {
    return new Promise(async (resolve, reject) => {
      await csrf()
      await api.post('/logout')
      await authStore.clearAuth()
      resolve(true)
    })
  }

  return { login, register, logout }
}
