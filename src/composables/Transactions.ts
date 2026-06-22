import api from '@/services/api'
import { Deserializer } from 'jsonapi-serializer'

export async function list(attrs = {}) {
  const response = await api.get(`/transactions?${new URLSearchParams(attrs).toString()}`)
  const deserializedData = await new Deserializer({ keyForAttribute: 'camelCase' }).deserialize(
    response.data,
  )

  return { data: deserializedData, pagination: response.data.meta }
}

export async function create(attrs: { value: number; type: 'deposit' | 'withdrawal' }) {
  const response = await api.post('/transactions', attrs)
  const deserializedData = await new Deserializer({ keyForAttribute: 'camelCase' }).deserialize(
    response.data,
  )

  return deserializedData
}
