import { useState, useEffect, useCallback } from 'react'
import { getReferrals } from '../services/referralsApi'

export const useReferrals = () => {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')

  const fetchReferrals = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const responseJson = await getReferrals({ search, sort })
      setData(responseJson.data)
    } catch (err) {
      const status = err.response?.status
      const message = err.response?.data?.message || err.message
      setError(status ? `${message} (Status: ${status})` : message)
    } finally {
      setIsLoading(false)
    }
  }, [search, sort])

  useEffect(() => {
    fetchReferrals()
  }, [fetchReferrals])

  return {
    data,
    isLoading,
    error,
    search,
    setSearch,
    sort,
    setSort,
  }
}