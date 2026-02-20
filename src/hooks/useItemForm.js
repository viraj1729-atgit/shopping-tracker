import { useState } from 'react'
import { EMPTY_FORM } from '../utils/constants'

// ============================================================
//  useItemForm — handles add/edit form state
// ============================================================

export function useItemForm() {
  const [form,   setForm]   = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [open,   setOpen]   = useState(false)

  const openAdd = () => {
    setForm(EMPTY_FORM)
    setEditId(null)
    setOpen(true)
  }

  const openEdit = (item) => {
    setForm({
      name:     item.name,
      category: item.category,
      quantity: item.quantity,
      unit:     item.unit,
      price:    item.price === 0 ? '' : item.price,
      priority: item.priority,
      dueDate:  item.dueDate || '',
      note:     item.note    || '',
    })
    setEditId(item.id)
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    setEditId(null)
    setForm(EMPTY_FORM)
  }

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const isValid = form.name.trim().length > 0

  return {
    form,
    editId,
    open,
    openAdd,
    openEdit,
    close,
    updateField,
    isValid,
  }
}
