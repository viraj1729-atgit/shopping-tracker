import { CATEGORIES, UNITS, PRIORITIES, PRIORITY_CONFIG } from '../utils/constants'
import { calcSubtotal } from '../utils/helpers'
import styles from './ItemForm.module.css'

// ============================================================
//  ItemForm — Add / Edit form panel
// ============================================================

export default function ItemForm({ form, editId, onClose, onSave, updateField }) {
  const subtotal = form.price && form.quantity
    ? (parseFloat(form.price) * parseFloat(form.quantity)).toFixed(2)
    : null

  const handleSave = () => {
    if (!form.name.trim()) return
    onSave()
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label={editId ? 'Edit item' : 'Add item'}>
        <div className={styles.panelHeader}>
          <div>
            <div className={styles.panelEyebrow}>{editId ? 'EDIT ITEM' : 'NEW ITEM'}</div>
            <h2 className={styles.panelTitle}>{editId ? '✏️ Update Details' : '✦ Add to List'}</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close form">✕</button>
        </div>

        <div className={styles.formGrid}>
          {/* Name */}
          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label className={styles.label} htmlFor="item-name">Item Name *</label>
            <input
              id="item-name"
              type="text"
              placeholder="e.g. Almond Butter, Greek Yogurt…"
              value={form.name}
              onChange={e => updateField('name', e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              autoFocus
            />
          </div>

          {/* Category */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-category">Category</label>
            <select id="item-category" value={form.category} onChange={e => updateField('category', e.target.value)}>
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
              ))}
            </select>
          </div>

          {/* Priority */}
          <div className={styles.field}>
            <label className={styles.label}>Priority</label>
            <div className={styles.priorityGroup}>
              {PRIORITIES.map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => updateField('priority', p)}
                  className={`${styles.priorityBtn} ${form.priority === p ? styles.priorityActive : ''}`}
                  style={form.priority === p ? {
                    background: PRIORITY_CONFIG[p].bg,
                    borderColor: PRIORITY_CONFIG[p].color,
                    color: PRIORITY_CONFIG[p].color,
                  } : {}}
                >
                  {PRIORITY_CONFIG[p].label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-qty">Quantity</label>
            <input
              id="item-qty"
              type="number"
              min="0.1"
              step="0.1"
              value={form.quantity}
              onChange={e => updateField('quantity', parseFloat(e.target.value) || 1)}
            />
          </div>

          {/* Unit */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-unit">Unit</label>
            <select id="item-unit" value={form.unit} onChange={e => updateField('unit', e.target.value)}>
              {UNITS.map(u => <option key={u}>{u}</option>)}
            </select>
          </div>

          {/* Price */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-price">Price per unit ($)</label>
            <input
              id="item-price"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.price}
              onChange={e => updateField('price', e.target.value)}
            />
          </div>

          {/* Due Date */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-date">Buy By Date</label>
            <input
              id="item-date"
              type="date"
              value={form.dueDate}
              onChange={e => updateField('dueDate', e.target.value)}
            />
          </div>

          {/* Note */}
          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label className={styles.label} htmlFor="item-note">Note (optional)</label>
            <input
              id="item-note"
              type="text"
              placeholder="Brand preference, special instructions…"
              value={form.note}
              onChange={e => updateField('note', e.target.value)}
            />
          </div>
        </div>

        {/* Subtotal preview */}
        {subtotal && parseFloat(subtotal) > 0 && (
          <div className={styles.subtotalPreview}>
            <span>Estimated subtotal</span>
            <strong>${subtotal}</strong>
          </div>
        )}

        <div className={styles.formFooter}>
          <button className={styles.cancelBtn} onClick={onClose} type="button">Cancel</button>
          <button
            className={styles.saveBtn}
            onClick={handleSave}
            type="button"
            disabled={!form.name.trim()}
          >
            {editId ? 'Save Changes' : '+ Add to List'}
          </button>
        </div>
      </div>
    </div>
  )
}
