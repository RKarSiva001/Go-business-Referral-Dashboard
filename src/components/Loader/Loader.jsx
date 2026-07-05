const Loader = ({ label = 'Loading…' }) => {
  return (
    <div className="loader-wrapper">
      <div className="loader-spinner" />
      <span className="loader-label">{label}</span>
    </div>
  )
}

export default Loader