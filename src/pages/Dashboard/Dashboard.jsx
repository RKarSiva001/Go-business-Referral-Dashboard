import { useEffect } from 'react'
import { useReferrals } from '../../hooks/useReferrals'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import Overview from '../../components/Overview/Overview'
import ServiceSummary from '../../components/ServiceSummary/ServiceSummary'
import ShareReferral from '../../components/ShareReferral/ShareReferral'
import ReferralsTable from '../../components/ReferralsTable/ReferralsTable'
import './Dashboard.css'

const Dashboard = () => {
  const { data, isLoading, error, search, setSearch, sort, setSort } = useReferrals()

  useEffect(() => {
    document.title = 'Referral Dashboard — Go Business'
  }, [])

  return (
    <div className="dashboard-page container-fluid-app">
      <header className="dashboard-header">
        <h1>Referral Dashboard</h1>
        <p>Track your referrals, earnings, and partner activity in one place.</p>
      </header>

      {isLoading && <Loader label="Loading dashboard…" />}
      {!isLoading && error && <ErrorMessage message={error} />}

      {!isLoading && !error && data && (
        <>
          <Overview metrics={data.metrics} />
          <ServiceSummary summary={data.serviceSummary} />
          <ShareReferral referral={data.referral} />
          <ReferralsTable
            referrals={data.referrals}
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
          />
        </>
      )}
    </div>
  )
}

export default Dashboard