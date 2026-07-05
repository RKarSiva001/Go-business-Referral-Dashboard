import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getReferrals } from '../../services/referralsApi'
import { formatDate } from '../../utils/formatDate'
import { formatCurrency } from '../../utils/formatCurrency'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import './ReferralDetail.css'

const extractReferralRow = (data, id) => {
  if (!data) return null

  // Shape 1: data itself is the row
  if (data.id !== undefined && String(data.id) === String(id)) {
    return data
  }

  // Shape 2: row nested inside data.referrals
  if (Array.isArray(data.referrals)) {
    return data.referrals.find((row) => String(row.id) === String(id)) || null
  }

  // Shape 3: data.referral is the row (singular key some responses may use)
  if (data.referral && String(data.referral.id) === String(id)) {
    return data.referral
  }

  return null
}

const ReferralDetail = () => {
  const { id } = useParams()
  const [referral, setReferral] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchReferral = async () => {
      setIsLoading(true)
      setError('')
      setNotFound(false)

      try {
        const responseJson = await getReferrals({ id })
        const row = extractReferralRow(responseJson.data, id)

        if (!row) {
          setNotFound(true)
        } else {
          setReferral(row)
        }
      } catch (err) {
        const status = err.response?.status
        const message = err.response?.data?.message || err.message
        setError(status ? `${message} (Status: ${status})` : message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchReferral()
  }, [id])

  useEffect(() => {
    document.title = referral
      ? `${referral.name} — Referral Details`
      : 'Referral Details — Go Business'
  }, [referral])

  if (isLoading) {
    return (
      <div className="referral-detail-page container-fluid-app">
        <Loader label="Loading referral…" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="referral-detail-page container-fluid-app">
        <ErrorMessage message={error} />
      </div>
    )
  }

  if (notFound || !referral) {
    return (
      <div className="referral-detail-page container-fluid-app">
        <h1>Referral not found</h1>
        <Link to="/" className="referral-detail-back-link">
          ← Back to dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="referral-detail-page container-fluid-app">
      <Link to="/" className="referral-detail-back-link">
        ← Back to dashboard
      </Link>

      <h1 className="referral-detail-heading">Referral Details</h1>

      <div className="referral-detail-card">
        <h2 className="referral-detail-name">{referral.name}</h2>

        <dl className="referral-detail-list">
          <div className="referral-detail-row">
            <dt>Referral ID</dt>
            <dd>{referral.id}</dd>
          </div>

          <div className="referral-detail-row">
            <dt>Service Name</dt>
            <dd>{referral.serviceName}</dd>
          </div>

          <div className="referral-detail-row">
            <dt>Date</dt>
            <dd>{formatDate(referral.date)}</dd>
          </div>

          <div className="referral-detail-row">
            <dt>Profit</dt>
            <dd>{formatCurrency(referral.profit)}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export default ReferralDetail