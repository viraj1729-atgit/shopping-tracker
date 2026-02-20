import styles from './Header.module.css'

// ============================================================
//  Header — title + stat cards + progress bar
// ============================================================

export default function Header({ stats }) {
  const { total, purchased, remaining, budget, progress, overdueCount, highPriority } = stats

  return (
    <header className={styles.header}>
      <div className={styles.titleBlock}>
        <div className={styles.eyebrow}>SMART CART</div>
        <h1 className={styles.h1}>Shopping List</h1>
        {overdueCount > 0 && (
          <div className={styles.alert}>
            ⚠ {overdueCount} overdue item{overdueCount > 1 ? 's' : ''}
          </div>
        )}
        {highPriority > 0 && !overdueCount && (
          <div className={styles.alertHigh}>
            🔴 {highPriority} high-priority item{highPriority > 1 ? 's' : ''} pending
          </div>
        )}
      </div>

      <div className={styles.statsGrid}>
        <StatCard value={total}     label="Total"     />
        <StatCard value={purchased} label="Purchased" color="green"  />
        <StatCard value={`$${remaining.toFixed(2)}`} label="Remaining" color="gold" />
        <StatCard value={`$${budget.toFixed(2)}`}    label="Budget"    color="dim"  />
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressBar}
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
        <div className={styles.progressLabel}>
          <span>{progress}% complete</span>
          <span>{purchased} of {total} items</span>
        </div>
      </div>
    </header>
  )
}

function StatCard({ value, label, color }) {
  const colorMap = {
    green: { num: '#6BCB77', bg: 'rgba(107,203,119,0.08)', border: 'rgba(107,203,119,0.2)' },
    gold:  { num: '#FFD166', bg: 'rgba(255,209,102,0.08)', border: 'rgba(255,209,102,0.2)' },
    dim:   { num: '#888',    bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.08)' },
  }
  const c = colorMap[color] || { num: '#E8E8E8', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)' }

  return (
    <div
      className={styles.statCard}
      style={{ background: c.bg, borderColor: c.border }}
    >
      <span className={styles.statNum} style={{ color: c.num }}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}
