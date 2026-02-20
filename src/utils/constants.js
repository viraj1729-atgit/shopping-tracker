// ============================================================
//  SMART CART — Constants
// ============================================================

export const CATEGORIES = [
  { id: "produce",   label: "Produce",      emoji: "🥦" },
  { id: "meat",      label: "Meat",         emoji: "🥩" },
  { id: "dairy",     label: "Dairy",        emoji: "🥛" },
  { id: "personal",  label: "Personal Care",emoji: "🧴" },
  { id: "household", label: "Household",    emoji: "🏠" },
  { id: "bakery",    label: "Bakery",       emoji: "🍞" },
  { id: "pantry",    label: "Pantry",       emoji: "🥫" },
  { id: "frozen",    label: "Frozen",       emoji: "❄️" },
  { id: "beverages", label: "Beverages",    emoji: "🍷" },
  { id: "health",    label: "Health",       emoji: "💊" },
  { id: "snacks",    label: "Snacks",       emoji: "🍫" },
  { id: "other",     label: "Other",        emoji: "🛒" },
]

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map(c => [c.id, c])
)

export const UNITS = [
  "pcs", "kg", "g", "lbs", "oz",
  "L",   "mL", "pack", "dozen", "box",
  "bag", "can", "bottle", "bunch", "jar",
]

export const PRIORITIES = ["low", "medium", "high"]

export const PRIORITY_CONFIG = {
  low:    { label: "Low",    color: "#6BCB77", bg: "rgba(107,203,119,0.12)" },
  medium: { label: "Medium", color: "#FFD166", bg: "rgba(255,209,102,0.12)" },
  high:   { label: "High",   color: "#EF476F", bg: "rgba(239,71,111,0.12)"  },
}

export const SORT_OPTIONS = [
  { value: "addedAt",  label: "Latest Added"   },
  { value: "name",     label: "Name A–Z"       },
  { value: "price",    label: "Highest Price"  },
  { value: "priority", label: "Priority"       },
  { value: "dueDate",  label: "Due Date"       },
]

export const STATUS_OPTIONS = [
  { value: "all",       label: "All Status"  },
  { value: "pending",   label: "Pending"     },
  { value: "purchased", label: "Purchased"   },
]

export const EMPTY_FORM = {
  name:     "",
  category: "other",
  quantity: 1,
  unit:     "pcs",
  price:    "",
  priority: "medium",
  dueDate:  "",
  note:     "",
}

export const DEMO_ITEMS = [
  {
    id: "demo1",
    name: "Organic Apples",
    category: "produce",
    quantity: 6,
    unit: "pcs",
    price: 0.65,
    priority: "medium",
    dueDate: new Date().toISOString().slice(0, 10),
    purchased: false,
    note: "Red Delicious or Fuji",
    addedAt: Date.now() - 4000,
  },
  {
    id: "demo2",
    name: "Whole Milk",
    category: "dairy",
    quantity: 2,
    unit: "L",
    price: 2.49,
    priority: "high",
    dueDate: new Date().toISOString().slice(0, 10),
    purchased: false,
    note: "",
    addedAt: Date.now() - 3000,
  },
  {
    id: "demo3",
    name: "Sourdough Bread",
    category: "bakery",
    quantity: 1,
    unit: "pack",
    price: 5.50,
    priority: "low",
    dueDate: "",
    purchased: true,
    note: "Sliced",
    addedAt: Date.now() - 2000,
  },
  {
    id: "demo4",
    name: "Chicken Breast",
    category: "meat",
    quantity: 0.75,
    unit: "kg",
    price: 8.99,
    priority: "high",
    dueDate: "",
    purchased: false,
    note: "Boneless, skinless",
    addedAt: Date.now() - 1000,
  },
  {
    id: "demo5",
    name: "Greek Yogurt",
    category: "dairy",
    quantity: 4,
    unit: "pcs",
    price: 1.89,
    priority: "medium",
    dueDate: "",
    purchased: false,
    note: "Plain, full-fat",
    addedAt: Date.now(),
  },
]
