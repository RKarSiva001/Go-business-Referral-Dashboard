import { useState, useEffect } from 'react'
import ReferralTableRow from '../ReferralTableRow/ReferralTableRow'
import SearchSort from '../SearchSort/SearchSort'
import Pagination, { PAGE_SIZE } from '../Pagination/Pagination'
import './ReferralsTable.css'

const ReferralsTable = ({
  referrals = [],
  search,
  onSearchChange,
  sort,
  onSortChange,
}) => {
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    setCurrentPage(1)
  }, [referrals])

  const startIndex = (currentPage - 1) * PAGE_SIZE
  const pageItems = referrals.slice(startIndex, startIndex + PAGE_SIZE)

  return (
    <section className="referrals-table-section" aria-label="All referrals">
      <div className="referrals-table-header">
        <h2 className="referrals-table-title">All referrals</h2>
        <SearchSort
          search={search}
          onSearchChange={onSearchChange}
          sort={sort}
          onSortChange={onSortChange}
        />
      </div>

      <div className="referrals-table-wrapper">
        <table className="referrals-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Date</th>
              <th>Profit</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={4} className="referrals-table-empty">
                  No matching entries
                </td>
              </tr>
            ) : (
              pageItems.map((referral) => (
                <ReferralTableRow key={referral.id} referral={referral} />
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        totalItems={referrals.length}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </section>
  )
}

export default ReferralsTable