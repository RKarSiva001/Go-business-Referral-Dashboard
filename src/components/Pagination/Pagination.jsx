import './Pagination.css'

const PAGE_SIZE = 10

const Pagination = ({ totalItems, currentPage, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE))

  const from = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const to = Math.min(currentPage * PAGE_SIZE, totalItems)

  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1)
  }

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1)
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="pagination-bar">
      <span className="pagination-summary">
        Showing {from}–{to} of {totalItems} entries
      </span>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button type="button" onClick={handlePrevious} disabled={currentPage === 1}>
            Previous
          </button>

          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              className={pageNumber === currentPage ? 'pagination-page-active' : ''}
              onClick={() => onPageChange(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}

          <button type="button" onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Pagination
export { PAGE_SIZE }