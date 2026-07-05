import api from './api'

export const getReferrals = async ({ search, sort, id } = {}) => {
  const params = {}

  if (id !== undefined) params.id = id
  if (search) params.search = search
  if (sort) params.sort = sort

  const response = await api.get('/api/referrals', { params })
  return response.data
}