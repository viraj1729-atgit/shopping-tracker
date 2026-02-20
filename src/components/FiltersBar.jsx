import { CATEGORIES, SORT_OPTIONS, STATUS_OPTIONS } from '../utils/constants'
import styles from './FiltersBar.module.css'

// ============================================================
//  FiltersBar — search + filter + sort controls
// ============================================================

export default function FiltersBar({
  search, setSearch,
  category, setCategory,
  status, setStatus,
  sortBy, setSortBy,
  resultCount,
  onReset,
}) {
  const hasFilters = search || category !== 'all' || status !== 'all' || sortBy !== 'addedAt'

  return (
    <div className={styles.bar}>
      <div className={styles.row1}>
        {/* Search */}
        <div className={styles.searchWrap}>
          <SearchIcon />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search items or notes…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => setSearch('')} aria-label="Clear search">✕</button>
          )}
        </div>

        {hasFilters && (
          <button className={styles.resetBtn} onClick={onReset} title="Reset all filters">
            Reset
          </button>
        )}
      </div>

      <div className={styles.row2}>
        {/* Category filter */}
        <select
          className={styles.select}
          value={category}
          onChange={e => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          className={styles.select}
          value={status}
          onChange={e => setStatus(e.target.value)}
          aria-label="Filter by status"
        >
          {STATUS_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          className={styles.select}
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          aria-label="Sort items"
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Result count */}
        <span className={styles.count}>
          {resultCount} item{resultCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg className="searchIcon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
