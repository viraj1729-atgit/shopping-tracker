import styles from './Toast.module.css'

// ============================================================
//  Toast — slide-in notification
// ============================================================

export default function Toast({ toast }) {
  if (!toast) return null

  const isError   = toast.type === 'error'
  const isWarning = toast.type === 'warning'

  const icon = isError ? '✕' : isWarning ? '⚠' : '✓'
  const cls  = isError
    ? styles.toastError
    : isWarning
    ? styles.toastWarning
    : styles.toastSuccess

  return (
    <div className={`${styles.toast} ${cls}`} role="status" aria-live="polite">
      <span className={styles.icon}>{icon}</span>
      {toast.msg}
    </div>
  )
}
