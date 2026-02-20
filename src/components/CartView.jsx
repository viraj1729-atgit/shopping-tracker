import { CATEGORIES, CATEGORY_MAP } from '../utils/constants'
import { calcTotal, groupByCategory } from '../utils/helpers'
import ItemRow from './ItemRow'
import styles from './CartView.module.css'

// ============================================================
//  CartView — cart grouped by category + summary
// ============================================================

export default function CartView({ items, onToggle, onEdit, onDelete }) {
  const cartItems = items.filter(i => !i.purchased)
  const total     = calcTotal(cartItems)
  const grouped   = groupByCategory(cartItems)
  const itemCount = cartItems.length
  const catCount  = Object.keys(grouped).length

  if (itemCount === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>✅</div>
        <h3 className={styles.emptyTitle}>All done!</h3>
        <p className={styles.emptyText}>Every item has been purchased. Great shopping trip!</p>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.cartHeader}>
        <div>
          <h2 className={styles.cartTitle}>🛒 Cart</h2>
          <p className={styles.cartSub}>{itemCount} items across {catCount} categories</p>
        </div>
        <div className={styles.totalBadge}>${total.toFixed(2)}</div>
      </div>

      {/* Grouped items */}
      {CATEGORIES.map(cat => {
        const catItems = grouped[cat.id]
        if (!catItems?.length) return null
        const catTotal = calcTotal(catItems)

        return (
          <div key={cat.id} className={styles.group}>
            <div className={styles.groupLabel}>
              <span>{cat.emoji} {cat.label}</span>
              <span className={styles.groupTotal}>${catTotal.toFixed(2)}</span>
            </div>
            <div className={styles.groupItems}>
              {catItems.map(item => (
                <ItemRow
                  key={item.id}
                  item={item}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        )
      })}

      {/* Order summary */}
      <div className={styles.summary}>
        <div className={styles.summaryTitle}>Order Summary</div>
        {CATEGORIES.map(cat => {
          const catItems = grouped[cat.id]
          if (!catItems?.length) return null
          return (
            <div key={cat.id} className={styles.summaryRow}>
              <span>{cat.emoji} {cat.label} ({catItems.length})</span>
              <span>${calcTotal(catItems).toFixed(2)}</span>
            </div>
          )
        })}
        <div className={styles.summaryDivider} />
        <div className={styles.summaryTotal}>
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
