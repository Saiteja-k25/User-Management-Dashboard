import { PAGE_SIZES } from '../utils/constants'

export default function Pagination({ currentPage, totalPages, pageSize, total, onPageChange, onPageSizeChange }) {
  const start = total === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const end   = Math.min(currentPage * pageSize, total)
  const pages = totalPages || 1

  return (
    <div className="pagination">
      <span className="pag-info">
        {total === 0 ? 'No results' : `Showing ${start}–${end} of ${total}`}
      </span>

      <div className="pag-right">
        <div className="pag-sizes">
          <span>Rows per page:</span>
          {PAGE_SIZES.map(s => (
            <button
              key={s}
              className={`size-btn ${pageSize === s ? 'size-btn--active' : ''}`}
              onClick={() => onPageSizeChange(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="pag-nav">
          <button className="nav-btn" onClick={() => onPageChange(1)} disabled={currentPage === 1} title="First page">«</button>
          <button className="nav-btn" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} title="Previous">‹</button>
          <span className="pag-count">{currentPage} / {pages}</span>
          <button className="nav-btn" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === pages} title="Next">›</button>
          <button className="nav-btn" onClick={() => onPageChange(pages)} disabled={currentPage === pages} title="Last page">»</button>
        </div>
      </div>
    </div>
  )
}
