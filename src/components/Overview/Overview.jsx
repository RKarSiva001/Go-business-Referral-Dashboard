import './Overview.css'

const Overview = ({ metrics = [] }) => {
  return (
    <section className="overview-section" role="region" aria-label="Overview metrics">
      <h2 className="overview-title">Overview</h2>

      <div className="overview-grid">
        {metrics.map((metric) => (
          <div className="overview-card" key={metric.id}>
            <span className="overview-card-value">{metric.value}</span>
            <span className="overview-card-label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Overview