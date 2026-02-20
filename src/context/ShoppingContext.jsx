import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { generateId, saveToStorage, loadFromStorage } from '../utils/helpers'
import { DEMO_ITEMS } from '../utils/constants'

// ============================================================
//  SMART CART — Context & Reducer
// ============================================================

const STORAGE_KEY = 'smart-cart-items'

const ShoppingContext = createContext(null)

// --- Reducer ---
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [
          { ...action.payload, id: generateId(), addedAt: Date.now(), purchased: false },
          ...state.items,
        ],
      }

    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, ...action.payload } : i
        ),
      }

    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload),
      }

    case 'TOGGLE_PURCHASED':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, purchased: !i.purchased } : i
        ),
      }

    case 'CLEAR_PURCHASED':
      return {
        ...state,
        items: state.items.filter(i => !i.purchased),
      }

    case 'MARK_ALL_PURCHASED':
      return {
        ...state,
        items: state.items.map(i => ({ ...i, purchased: true })),
      }

    case 'UNMARK_ALL':
      return {
        ...state,
        items: state.items.map(i => ({ ...i, purchased: false })),
      }

    case 'REORDER_ITEMS':
      return { ...state, items: action.payload }

    case 'SET_ITEMS':
      return { ...state, items: action.payload }

    case 'SET_TOAST':
      return { ...state, toast: action.payload }

    default:
      return state
  }
}

// --- Initial state ---
function getInitialState() {
  const stored = loadFromStorage(STORAGE_KEY, null)
  return {
    items: stored ?? DEMO_ITEMS,
    toast: null,
  }
}

// --- Provider ---
export function ShoppingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState)

  // Persist to localStorage on change
  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.items)
  }, [state.items])

  // Auto-clear toast
  useEffect(() => {
    if (!state.toast) return
    const timer = setTimeout(() => dispatch({ type: 'SET_TOAST', payload: null }), 2800)
    return () => clearTimeout(timer)
  }, [state.toast])

  const showToast = useCallback((msg, type = 'success') => {
    dispatch({ type: 'SET_TOAST', payload: { msg, type } })
  }, [])

  const addItem = useCallback((data) => {
    dispatch({ type: 'ADD_ITEM', payload: data })
    showToast('Item added to list!')
  }, [showToast])

  const updateItem = useCallback((data) => {
    dispatch({ type: 'UPDATE_ITEM', payload: data })
    showToast('Item updated!')
  }, [showToast])

  const deleteItem = useCallback((id) => {
    dispatch({ type: 'DELETE_ITEM', payload: id })
    showToast('Item removed.', 'error')
  }, [showToast])

  const togglePurchased = useCallback((id) => {
    dispatch({ type: 'TOGGLE_PURCHASED', payload: id })
  }, [])

  const clearPurchased = useCallback(() => {
    dispatch({ type: 'CLEAR_PURCHASED' })
    showToast('Cleared purchased items!')
  }, [showToast])

  const markAllPurchased = useCallback(() => {
    dispatch({ type: 'MARK_ALL_PURCHASED' })
    showToast('All items marked as purchased!')
  }, [showToast])

  const unmarkAll = useCallback(() => {
    dispatch({ type: 'UNMARK_ALL' })
    showToast('All items reset to pending.')
  }, [showToast])

  const value = {
    items: state.items,
    toast: state.toast,
    showToast,
    addItem,
    updateItem,
    deleteItem,
    togglePurchased,
    clearPurchased,
    markAllPurchased,
    unmarkAll,
  }

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  )
}

// --- Hook ---
export function useShopping() {
  const ctx = useContext(ShoppingContext)
  if (!ctx) throw new Error('useShopping must be used inside ShoppingProvider')
  return ctx
}
