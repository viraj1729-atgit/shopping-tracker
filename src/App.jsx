import { useState } from 'react'
import { ShoppingProvider, useShopping } from './context/ShoppingContext'
import { useListFilters } from './hooks/useListFilters'
import { useItemForm } from './hooks/useItemForm'
import { getStats } from './utils/helpers'
import Header    from './components/Header'
import Toast     from './components/Toast'
import ItemForm  from './components/ItemForm'
import ItemRow   from './components/ItemRow'
import FiltersBar from './components/FiltersBar'
import CartView  from './components/CartView'
import styles from './App.module.css'

// ============================================================
//  Inner App — uses shopping context
// ============================================================

function AppInner() {
  const {
    items,
    toast,
    addItem,
    updateItem,
    deleteItem,
    togglePurchased,
    clearPurchased,
    markAllPurchased,
    unmarkAll,
  } = useShopping()

  const [view, setView] = useState('list') // 'list' | 'cart'

  const filters = useListFilters(items)
  const formCtrl = useItemForm()

  const stats = getStats(items)
  const purchasedCount = stats.purchased

  // Handle form save
  const handleSave = () => {
    const payload = {
      ...formCtrl.form,
      price: parseFloat(formCtrl.form.price) || 0,
      quantity: parseFloat(formCtrl.form.quantity) || 1,
    }
    if (formCtrl.editId) {
      updateItem({ id: formCtrl.editId, ...payload })
    } else {
      addItem(payload)
    }
    formCtrl.close()
  }

  return (
    <div className={styles.app}>
      {/* Background grain */}
      <div className="grain-overlay" />

      {/* Toast */}
      <Toast toast={toast} />

      {/* Form modal */}
      {formCtrl.open && (
        <ItemForm
          form={formCtrl.form}
          editId={formCtrl.editId}
          onClose={formCtrl.close}
          onSave={handleSave}
          updateField={formCtrl.updateField}
        />
      )}

      <div className={styles.container}>
        {/* Header */}
        <Header stats={stats} />

        {/* Nav */}
        <nav className={styles.nav}>
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${view === 'list' ? styles.tabActive : ''}`}
              onClick={() => setView('list')}
            >
              📋 All Items
              {items.length > 0 && (
                <span className={styles.tabBadge}>{items.length}</span>
              )}
            </button>
            <button
              className={`${styles.tab} ${view === 'cart' ? styles.tabActive : ''}`}
              onClick={() => setView('cart')}
            >
              🛒 Cart
              {stats.pending > 0 && (
                <span className={`${styles.tabBadge} ${styles.tabBadgePending}`}>{stats.pending}</span>
              )}
            </button>
          </div>

          <div className={styles.navActions}>
            {/* Bulk actions */}
            {view === 'list' && (
              <>
                {purchasedCount > 0 && (
                  <button className={styles.bulkBtn} onClick={clearPurchased} title="Remove all purchased">
                    🗑 Clear ({purchasedCount})
                  </button>
                )}
                {items.length > 0 && stats.pending > 0 && (
                  <button className={styles.bulkBtn} onClick={markAllPurchased} title="Mark all as purchased">
                    ✓ All
                  </button>
                )}
                {purchasedCount > 0 && (
                  <button className={styles.bulkBtn} onClick={unmarkAll} title="Reset all to pending">
                    ↺ Reset
                  </button>
                )}
              </>
            )}
            <button className={styles.addBtn} onClick={formCtrl.openAdd}>
              + Add Item
            </button>
          </div>
        </nav>

        {/* List view */}
        {view === 'list' && (
          <>
            <FiltersBar
              search={filters.search}   setSearch={filters.setSearch}
              category={filters.category} setCategory={filters.setCategory}
              status={filters.status}   setStatus={filters.setStatus}
              sortBy={filters.sortBy}   setSortBy={filters.setSortBy}
              resultCount={filters.filtered.length}
              onReset={filters.reset}
            />

            <div className={styles.list}>
              {filters.filtered.length === 0 ? (
                <EmptyState
                  hasItems={items.length > 0}
                  onAdd={formCtrl.openAdd}
                  onReset={filters.reset}
                />
              ) : (
                filters.filtered.map((item, i) => (
                  <div
                    key={item.id}
                    style={{ animationDelay: `${i * 30}ms` }}
                  >
                    <ItemRow
                      item={item}
                      onToggle={togglePurchased}
                      onEdit={formCtrl.openEdit}
                      onDelete={deleteItem}
                    />
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Cart view */}
        {view === 'cart' && (
          <CartView
            items={items}
            onToggle={togglePurchased}
            onEdit={formCtrl.openEdit}
            onDelete={deleteItem}
          />
        )}
      </div>
    </div>
  )
}

// ============================================================
//  Empty state
// ============================================================

function EmptyState({ hasItems, onAdd, onReset }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>{hasItems ? '🔍' : '🛒'}</div>
      <h3 className={styles.emptyTitle}>
        {hasItems ? 'No results found' : 'Your list is empty'}
      </h3>
      <p className={styles.emptyText}>
        {hasItems
          ? 'Try adjusting your filters or search query.'
          : 'Start by adding items you need to buy.'}
      </p>
      {hasItems ? (
        <button className={styles.emptyBtn} onClick={onReset}>Clear Filters</button>
      ) : (
        <button className={styles.emptyBtn} onClick={onAdd}>+ Add First Item</button>
      )}
    </div>
  )
}

// ============================================================
//  Root App — wraps with provider
// ============================================================

export default function App() {
  return (
    <ShoppingProvider>
      <AppInner />
    </ShoppingProvider>
  )
}
