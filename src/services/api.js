import axios from 'axios'
import { getToken } from '../utils/cookies'

const BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com'

const api = axios.create({
  baseURL: BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api