import { CATEGORY_MAP, PRIORITY_CONFIG } from '../utils/constants'
import { isOverdue, isDueToday } from '../utils/helpers'
import styles from './ItemRow.module.css'

// ============================================================
//  ItemRow — single item in the shopping list
// ============================================================

export default function ItemRow({ item, onToggle, onEdit, onDelete }) {
  const category  = CATEGORY_MAP[item.category] || CATEGORY_MAP['other']
  const priority  = PRIORITY_CONFIG[item.priority]
  const subtotal  = (parseFloat(item.price) || 0) * (parseFloat(item.quantity) || 0)
  const overdue   = isOverdue(item)
  const dueToday  = isDueToday(item)

  return (
    <div
      className={`${styles.row} ${item.purchased ? styles.purchased : ''} ${overdue ? styles.overdue : ''}`}
    >
      {/* Checkbox */}
      <button
        className={`${styles.checkbox} ${item.purchased ? styles.checkboxChecked : ''}`}
        onClick={() => onToggle(item.id)}
        aria-label={item.purchased ? 'Mark as pending' : 'Mark as purchased'}
        type="button"
      >
        {item.purchased && (
          <svg viewBox="0 0 12 12" fill="none" className={styles.checkmark}>
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Item info */}
      <div className={styles.info}>
        <div className={styles.topRow}>
          <span className={`${styles.name} ${item.purchased ? styles.namePurchased : ''}`}>
            {item.name}
          </span>
          <div className={styles.badges}>
            {overdue && (
              <span className={`${styles.badge} ${styles.badgeOverdue}`}>Overdue</span>
            )}
            {dueToday && !overdue && (
              <span className={`${styles.badge} ${styles.badgeToday}`}>Today</span>
            )}
            <span
              className={styles.badge}
              style={{
                background: priority.bg,
                color: priority.color,
                border: `1px solid ${priority.color}33`,
              }}
            >
              {priority.label}
            </span>
            <span className={`${styles.badge} ${styles.badgeCat}`}>
              {category.emoji} {category.label}
            </span>
          </div>
        </div>

        <div className={styles.meta}>
          <span className={styles.chip}>
            📦 {item.quantity} {item.unit}
          </span>
          {item.price > 0 && (
            <span className={styles.chip}>
              ${parseFloat(item.price).toFixed(2)}/unit
            </span>
          )}
          {subtotal > 0 && (
            <span className={`${styles.chip} ${styles.chipTotal}`}>
              ${subtotal.toFixed(2)}
            </span>
          )}
          {item.dueDate && (
            <span className={`${styles.chip} ${overdue ? styles.chipOverdue : dueToday ? styles.chipToday : ''}`}>
              📅 {item.dueDate}
            </span>
          )}
          {item.note && (
            <span className={`${styles.chip} ${styles.chipNote}`}>
              "{item.note}"
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button
          className={styles.actionBtn}
          onClick={() => onEdit(item)}
          aria-label="Edit item"
          type="button"
          title="Edit"
        >
          <EditIcon />
        </button>
        <button
          className={`${styles.actionBtn} ${styles.actionDelete}`}
          onClick={() => onDelete(item.id)}
          aria-label="Delete item"
          type="button"
          title="Delete"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  )
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
    </svg>
  )
}
