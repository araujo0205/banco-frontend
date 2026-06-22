import api from '@/services/api'
import { Deserializer } from 'jsonapi-serializer'

export async function getUser() {
  const response = await api.get('/user?include=account')
  const deserializedData = await new Deserializer({ keyForAttribute: 'camelCase' }).deserialize(
    response.data,
  )

  return deserializedData
}