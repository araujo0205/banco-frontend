import api from '@/services/api'
import { Deserializer } from 'jsonapi-serializer'

export async function getAccount() {
    const response = await api.get('/account')
    const deserializedData = await new Deserializer({ keyForAttribute: 'camelCase' }).deserialize(
        response.data,
    )

    return deserializedData
}