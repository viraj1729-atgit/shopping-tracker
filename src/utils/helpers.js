// ============================================================
//  SMART CART — Utility helpers
// ============================================================

/**
 * Generate a short random ID
 */
export function generateId() {
  return `item_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`
}

/**
 * Format price to 2 decimal places
 */
export function formatPrice(value) {
  const n = parseFloat(value)
  return isNaN(n) ? "0.00" : n.toFixed(2)
}

/**
 * Calculate subtotal for an item
 */
export function calcSubtotal(item) {
  return (parseFloat(item.price) || 0) * (parseFloat(item.quantity) || 0)
}

/**
 * Calculate total budget from items list
 */
export function calcTotal(items) {
  return items.reduce((sum, item) => sum + calcSubtotal(item), 0)
}

/**
 * Check if an item's due date has passed
 */
export function isOverdue(item) {
  if (!item.dueDate || item.purchased) return false
  return new Date(item.dueDate) < new Date(new Date().toDateString())
}

/**
 * Check if an item is due today
 */
export function isDueToday(item) {
  if (!item.dueDate || item.purchased) return false
  return item.dueDate === new Date().toISOString().slice(0, 10)
}

/**
 * Sort items by a given key
 */
export function sortItems(items, sortBy) {
  const PRIORITY_RANK = { high: 2, medium: 1, low: 0 }
  return [...items].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name)
      case "price":
        return calcSubtotal(b) - calcSubtotal(a)
      case "priority":
        return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
      case "dueDate":
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      case "addedAt":
      default:
        return b.addedAt - a.addedAt
    }
  })
}

/**
 * Filter items by search query, category, and status
 */
export function filterItems(items, { search, category, status }) {
  return items.filter(item => {
    const matchSearch = !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.note && item.note.toLowerCase().includes(search.toLowerCase()))
    const matchCat = !category || category === "all" || item.category === category
    const matchStatus =
      status === "pending"   ? !item.purchased :
      status === "purchased" ?  item.purchased :
      true
    return matchSearch && matchCat && matchStatus
  })
}

/**
 * Group items by category
 */
export function groupByCategory(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {})
}

/**
 * Get stats summary from items list
 */
export function getStats(items) {
  const total       = items.length
  const purchased   = items.filter(i => i.purchased).length
  const pending     = total - purchased
  const progress    = total ? Math.round((purchased / total) * 100) : 0
  const budget      = calcTotal(items)
  const remaining   = calcTotal(items.filter(i => !i.purchased))
  const overdueCount = items.filter(isOverdue).length
  const highPriority = items.filter(i => i.priority === "high" && !i.purchased).length

  return { total, purchased, pending, progress, budget, remaining, overdueCount, highPriority }
}

/**
 * Persist items to localStorage
 */
export function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // ignore
  }
}

/**
 * Load items from localStorage
 */
export function loadFromStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
