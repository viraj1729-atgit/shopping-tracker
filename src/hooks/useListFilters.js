import { useState, useMemo } from 'react'
import { filterItems, sortItems } from '../utils/helpers'

// ============================================================
//  useListFilters — encapsulates all filter/sort state
// ============================================================

export function useListFilters(items) {
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('all')
  const [status,   setStatus]   = useState('all')
  const [sortBy,   setSortBy]   = useState('addedAt')

  const filtered = useMemo(() => {
    const f = filterItems(items, { search, category, status })
    return sortItems(f, sortBy)
  }, [items, search, category, status, sortBy])

  const reset = () => {
    setSearch('')
    setCategory('all')
    setStatus('all')
    setSortBy('addedAt')
  }

  return {
    search,  setSearch,
    category, setCategory,
    status,   setStatus,
    sortBy,   setSortBy,
    filtered,
    reset,
  }
}
