import api from '@/services/api'
export async function list(attrs = {}) {
  const response = await api.get(`/transactions?${new URLSearchParams(attrs).toString()}`)

  return { data: response.data.data, pagination: response.data.meta }
}

export async function create(attrs: { value: number; type: 'deposit' | 'withdrawal' }) {
  const response = await api.post('/transactions', attrs)

  return response.data
}
