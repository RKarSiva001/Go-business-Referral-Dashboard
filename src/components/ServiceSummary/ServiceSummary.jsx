import './ServiceSummary.css'

const ServiceSummary = ({ summary }) => {
  if (!summary) return null

  return (
    <section
      className="service-summary-section"
      role="region"
      aria-label="Service summary"
    >
      <h2 className="service-summary-title">Service summary</h2>

      <div className="service-summary-grid">
        <div className="service-summary-item">
          <span className="service-summary-label">Service</span>
          <span className="service-summary-value">{summary.service}</span>
        </div>

        <div className="service-summary-item">
          <span className="service-summary-label">Your Referrals</span>
          <span className="service-summary-value">{summary.yourReferrals}</span>
        </div>

        <div className="service-summary-item">
          <span className="service-summary-label">Active Referrals</span>
          <span className="service-summary-value">{summary.activeReferrals}</span>
        </div>

        <div className="service-summary-item">
          <span className="service-summary-label">Total Ref. Earnings</span>
          <span className="service-summary-value">{summary.totalRefEarnings}</span>
        </div>
      </div>
    </section>
  )
}

export default ServiceSummary