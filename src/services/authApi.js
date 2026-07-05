import api from './api'

export const signIn = async (email, password) => {
  const response = await api.post('/api/auth/signin', { email, password })
  return response.data
}